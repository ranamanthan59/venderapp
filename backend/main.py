from fastapi import FastAPI, HTTPException, Body, Query
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from passlib.context import CryptContext
from typing import List, Optional, Dict
from datetime import datetime
from bson import ObjectId
import uuid

app = FastAPI(title="VendorBridge AI ERP")

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# MongoDB Connection
MONGO_DETAILS = "mongodb://localhost:27017"
client = AsyncIOMotorClient(MONGO_DETAILS)
db = client.vendorbridge

# Collections
users_col = db.users
vendors_col = db.vendors
rfqs_col = db.rfqs
quotes_col = db.quotations
po_col = db.purchase_orders
invoice_col = db.invoices
logs_col = db.activity_logs

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MODELS ---

class UserSchema(BaseModel):
    fullname: str
    email: EmailStr
    password: str
    role: str

class VendorSchema(BaseModel):
    company_name: str
    contact_person: str
    email: str
    phone: str
    gst_number: str
    category: str
    status: str = "Active"

class RFQSchema(BaseModel):
    title: str
    product_name: str
    quantity: int
    deadline: str
    assigned_vendors: List[str]
    status: str = "Open"
    created_at: str = Field(default_factory=lambda: datetime.now().isoformat())

class QuoteSchema(BaseModel):
    rfq_id: str
    rfq_title: str
    vendor_email: str
    vendor_name: str
    unit_price: float
    delivery_days: int
    warranty_months: int
    notes: Optional[str] = ""
    status: str = "Submitted"

# --- UTILS ---

async def log_activity(user: str, action: str, details: str):
    await logs_col.insert_one({
        "timestamp": datetime.now().isoformat(),
        "user": user,
        "action": action,
        "details": details
    })

# --- ROUTES ---

@app.post("/api/signup")
async def signup(user: UserSchema = Body(...)):
    if await users_col.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email exists")
    user_dict = user.dict()
    user_dict["password"] = pwd_context.hash(user.password)
    await users_col.insert_one(user_dict)
    await log_activity(user.fullname, "Signup", f"User {user.email} registered")
    return {"message": "Success"}

@app.post("/api/login")
async def login(credentials: dict = Body(...)):
    user = await users_col.find_one({"email": credentials["email"]})
    if not user or not pwd_context.verify(credentials["password"], user["password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    return {"status": "success", "user": {"fullname": user["fullname"], "email": user["email"], "role": user["role"]}}

@app.get("/api/stats")
async def get_stats():
    return {
        "pending_approvals": await quotes_col.count_documents({"status": "Selected"}),
        "active_rfqs": await rfqs_col.count_documents({"status": "Open"}),
        "vendors": await vendors_col.count_documents({}),
        "pos": await po_col.count_documents({})
    }

@app.post("/api/ai/query")
async def ai_assistant(data: dict = Body(...)):
    query = data.get("query", "").lower()
    if "total spend" in query:
        total = 0
        async for po in po_col.find():
            total += po["total_amount"]
        return {"response": f"Your total procurement spend to date is ${total:,.2f}."}
    return {"response": "I'm your VendorBridge AI. Try asking 'What is our total spend?'"}

@app.get("/api/vendors")
async def get_vendors():
    vendors = []
    async for v in vendors_col.find():
        v["_id"] = str(v["_id"])
        if "tech" in v["company_name"].lower():
            v["risk_score"] = "High Risk"
            v["risk_color"] = "#e74c3c"
        else:
            v["risk_score"] = "Low Risk"
            v["risk_color"] = "#2ecc71"
        vendors.append(v)
    return vendors

@app.post("/api/vendors")
async def add_vendor(vendor: VendorSchema, user: str = Query(...)):
    await vendors_col.insert_one(vendor.dict())
    await log_activity(user, "Vendor Registered", f"Registered {vendor.company_name}")
    return {"status": "success"}

@app.get("/api/rfqs")
async def get_rfqs():
    rfqs = []
    async for r in rfqs_col.find():
        r["_id"] = str(r["_id"])
        rfqs.append(r)
    return rfqs

@app.post("/api/rfqs")
async def create_rfq(rfq: RFQSchema, user: str = Query(...)):
    await rfqs_col.insert_one(rfq.dict())
    await log_activity(user, "RFQ Created", f"Created RFQ: {rfq.title}")
    return {"status": "success"}

@app.post("/api/quotations")
async def submit_quote(quote: QuoteSchema):
    await quotes_col.insert_one(quote.dict())
    await log_activity(quote.vendor_name, "Quote Submitted", f"Submitted quote for {quote.rfq_title}")
    return {"status": "success"}

@app.get("/api/quotations/{rfq_id}")
async def get_quotes(rfq_id: str):
    quotes = []
    async for q in quotes_col.find({"rfq_id": rfq_id}):
        q["_id"] = str(q["_id"])
        quotes.append(q)
    return quotes

# --- FIX: UPDATED FOR BULK SELECTION ---
@app.post("/api/quotes/bulk-select")
async def bulk_select_quotes(data: dict = Body(...)):
    # data: { quote_ids: [], rfq_id: str, user: str }
    quote_ids = [ObjectId(qid) for qid in data["quote_ids"]]
    await quotes_col.update_many(
        {"_id": {"$in": quote_ids}}, 
        {"$set": {"status": "Selected"}}
    )
    await log_activity(data["user"], "Bulk Vendor Selection", f"Selected {len(quote_ids)} vendors for RFQ ID: {data['rfq_id']}")
    return {"status": "success"}

@app.get("/api/approvals/pending")
async def get_pending_approvals():
    quotes = []
    async for q in quotes_col.find({"status": "Selected"}):
        q["_id"] = str(q["_id"])
        quotes.append(q)
    return quotes

@app.post("/api/approvals/process")
async def process_approval(data: dict = Body(...)):
    status = "Approved" if data["action"] == "approve" else "Rejected"
    await quotes_col.update_one({"_id": ObjectId(data["quote_id"])}, {"$set": {"status": status}})
    if data["action"] == "approve":
        quote = await quotes_col.find_one({"_id": ObjectId(data["quote_id"])})
        rfq = await rfqs_col.find_one({"_id": ObjectId(data["rfq_id"])})
        po_number = f"PO-{uuid.uuid4().hex[:6].upper()}"
        po_entry = {
            "po_number": po_number,
            "vendor_name": quote["vendor_name"],
            "vendor_email": quote["vendor_email"],
            "rfq_title": quote["rfq_title"],
            "item_name": rfq["product_name"],
            "quantity": rfq["quantity"],
            "unit_price": quote["unit_price"],
            "total_amount": quote["unit_price"] * rfq["quantity"],
            "date": datetime.now().isoformat(),
            "status": "Approved"
        }
        await po_col.insert_one(po_entry)
        invoice_entry = {
            "invoice_number": f"INV-{uuid.uuid4().hex[:6].upper()}",
            "po_number": po_number,
            "vendor_name": quote["vendor_name"],
            "subtotal": quote["unit_price"] * rfq["quantity"],
            "tax": (quote["unit_price"] * rfq["quantity"]) * 0.18,
            "grand_total": (quote["unit_price"] * rfq["quantity"]) * 1.18,
            "status": "Unpaid",
            "date": datetime.now().isoformat()
        }
        await invoice_col.insert_one(invoice_entry)
    await log_activity(data["manager"], f"Decision: {status}", f"Processed quote {data['quote_id']}")
    return {"status": "success"}

@app.get("/api/pos")
async def get_pos():
    pos = []
    async for p in po_col.find().sort("date", -1):
        p["_id"] = str(p["_id"])
        pos.append(p)
    return pos

@app.get("/api/invoices")
async def get_invoices():
    invs = []
    async for i in invoice_col.find().sort("date", -1):
        i["_id"] = str(i["_id"])
        invs.append(i)
    return invs

@app.get("/api/reports/analytics")
async def get_analytics():
    spending_by_month = {}
    async for po in po_col.find():
        date_obj = datetime.fromisoformat(po["date"])
        month = date_obj.strftime("%b")
        spending_by_month[month] = spending_by_month.get(month, 0) + po["total_amount"]
    vendor_perf = {}
    async for po in po_col.find():
        v = po["vendor_name"]
        vendor_perf[v] = vendor_perf.get(v, 0) + 1
    return {
        "monthly_spend": [{"name": m, "amount": a} for m, a in spending_by_month.items()],
        "vendor_performance": [{"name": v, "pos": count} for v, count in vendor_perf.items()]
    }

@app.get("/api/logs")
async def get_logs():
    logs = []
    async for l in logs_col.find().sort("timestamp", -1).limit(50):
        l["_id"] = str(l["_id"])
        logs.append(l)
    return logs

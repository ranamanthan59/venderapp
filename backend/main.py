from fastapi import FastAPI, HTTPException, Body, Query
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from passlib.context import CryptContext
from typing import List, Optional
from datetime import datetime
import uuid

app = FastAPI(title="VendorBridge API")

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
approvals_col = db.approvals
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

class ApprovalActionSchema(BaseModel):
    quote_id: str
    rfq_id: str
    action: str  # approve, reject
    remarks: str
    manager_name: str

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
    await log_activity(user.fullname, "Signup", f"User {user.email} registered as {user.role}")
    return {"message": "Success"}

@app.post("/api/login")
async def login(credentials: dict = Body(...)):
    user = await users_col.find_one({"email": credentials["email"]})
    if not user or not pwd_context.verify(credentials["password"], user["password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    return {"status": "success", "user": {"fullname": user["fullname"], "email": user["email"], "role": user["role"]}}

# Dashboard Stats
@app.get("/api/stats")
async def get_stats():
    return {
        "pending_approvals": await quotes_col.count_documents({"status": "Submitted"}),
        "active_rfqs": await rfqs_col.count_documents({"status": "Open"}),
        "vendors": await vendors_col.count_documents({}),
        "pos": await po_col.count_documents({})
    }

# Vendor CRUD
@app.post("/api/vendors")
async def add_vendor(vendor: VendorSchema, user: str = Query(...)):
    await vendors_col.insert_one(vendor.dict())
    await log_activity(user, "Vendor Registered", f"Registered {vendor.company_name}")
    return {"status": "success"}

@app.get("/api/vendors")
async def get_vendors():
    vendors = []
    async for v in vendors_col.find():
        v["_id"] = str(v["_id"])
        vendors.append(v)
    return vendors

# RFQ CRUD
@app.post("/api/rfqs")
async def create_rfq(rfq: RFQSchema, user: str = Query(...)):
    await rfqs_col.insert_one(rfq.dict())
    await log_activity(user, "RFQ Created", f"Created RFQ: {rfq.title}")
    return {"status": "success"}

@app.get("/api/rfqs")
async def get_rfqs():
    rfqs = []
    async for r in rfqs_col.find():
        r["_id"] = str(r["_id"])
        rfqs.append(r)
    return rfqs

# Quotation CRUD
@app.post("/api/quotations")
async def submit_quote(quote: QuoteSchema):
    await quotes_col.insert_one(quote.dict())
    await log_activity(quote.vendor_name, "Quote Submitted", f"Submitted quote for RFQ ID: {quote.rfq_id}")
    return {"status": "success"}

@app.get("/api/quotations/{rfq_id}")
async def get_quotes(rfq_id: str):
    quotes = []
    async for q in quotes_col.find({"rfq_id": rfq_id}):
        q["_id"] = str(q["_id"])
        quotes.append(q)
    return quotes

# Approval Workflow
@app.post("/api/approvals")
async def process_approval(data: ApprovalActionSchema):
    status = "Approved" if data.action == "approve" else "Rejected"
    await quotes_col.update_one({"_id": data.quote_id}, {"$set": {"status": status}})
    await log_activity(data.manager_name, f"Quotation {status}", f"Decision for Quote ID: {data.quote_id}")
    
    if data.action == "approve":
        # Auto-generate PO
        po = {
            "po_number": f"PO-{uuid.uuid4().hex[:6].upper()}",
            "quote_id": data.quote_id,
            "rfq_id": data.rfq_id,
            "date": datetime.now().isoformat(),
            "status": "Generated"
        }
        await po_col.insert_one(po)
    return {"status": "success"}

# Logs
@app.get("/api/logs")
async def get_logs():
    logs = []
    async for l in logs_col.find().sort("timestamp", -1).limit(50):
        l["_id"] = str(l["_id"])
        logs.append(l)
    return logs

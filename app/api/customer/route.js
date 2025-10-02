import Customer from "@/models/Customer";
import dbConnect from "@/lib/db";

export async function GET(request) {
  await dbConnect();
  
  // Handle pagination
  const pno = request.nextUrl.searchParams.get("pno");
  if (pno) {
    const size = 10; // Number of customers per page
    const startIndex = (pno - 1) * size;
    const customers = await Customer.find()
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(size);
    return Response.json(customers);
  }

  // Handle search
  const s = request.nextUrl.searchParams.get("s");
  if (s) {
    const customers = await Customer
      .find({ 
        $or: [
          { name: { $regex: s, $options: 'i' } },
          { interests: { $regex: s, $options: 'i' } }
        ]
      })
      .sort({ createdAt: -1 });
    return Response.json(customers);
  }

  // Get all customers
  const customers = await Customer.find().sort({ createdAt: -1 });
  return Response.json(customers);
}

export async function POST(request) {
  await dbConnect();
  
  try {
    const body = await request.json();
    const customer = new Customer(body);
    await customer.save();
    return Response.json(customer, { status: 201 });
  } catch (error) {
    if (error.code === 11000) {
      return Response.json({ error: 'Member number already exists' }, { status: 400 });
    }
    return Response.json({ error: error.message }, { status: 400 });
  }
}

export async function PUT(request) {
  await dbConnect();
  
  try {
    const body = await request.json();
    const customer = await Customer.findByIdAndUpdate(
      body._id, 
      body, 
      { new: true, runValidators: true }
    );
    if (!customer) {
      return Response.json({ error: 'Customer not found' }, { status: 404 });
    }
    return Response.json(customer);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
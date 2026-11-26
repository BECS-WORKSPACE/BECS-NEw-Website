const mongoose = require('mongoose');
const uri = "mongodb+srv://Becs2k26:Becs2k26@cluster0.hap0jpp.mongodb.net/?appName=Cluster0";
mongoose.connect(uri).then(async () => {
  console.log('Connected to DB');
  const orders = await mongoose.connection.db.collection('orders').find().sort({createdAt: -1}).limit(5).toArray();
  console.log(JSON.stringify(orders, null, 2));
  process.exit(0);
}).catch(console.error);

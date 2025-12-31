// const Sequelize = require('sequelize');

// const sequelize = new Sequelize('sys', 'root', '019065', {
//     dialect: 'mysql',
//     host: 'localhost'
// });

// module.exports = sequelize;

// const mongodb = require("mongodb");
// const MongoClient = mongodb.MongoClient;

// let _db;

// const mongoConnect = (callback) => {
//   MongoClient.connect(
//     "mongodb+srv://tiengiap019065:019065@cluster0.7dco8ag.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
//   )
//     .then((client) => {
//       console.log("Connected to MongoDB");
//       _db = client.db(); // Lưu trữ kết nối đến cơ sở dữ liệu MongoDB
//       callback();
//     })
//     .catch((err) => {
//       console.log(err);
//       throw err;
//     });
// };

// const getDb = () => {
//     if (_db) {
//         return _db;
//     }
//     throw "No database found!";
// };

// exports.mongoConnect = mongoConnect; // Xuất hàm kết nối đến MongoDB
// exports.getDb = getDb; // Xuất hàm lấy kết nối đến MongoDB

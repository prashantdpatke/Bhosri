const AWS = require('aws-sdk');
AWS.config.update({ region: 'ap-south-1' });

const db = new AWS.DynamoDB.DocumentClient();

// Insert
db.put({
  TableName: 'Users',
  Item: {
    userId: 'U004',
    name: 'Ravi',
    status: 'active'
  }
}, console.log);

// Get
db.get({
  TableName: 'Users',
  Key: { userId: 'U001' }
}, (err, data) => {
  console.log(data);
});

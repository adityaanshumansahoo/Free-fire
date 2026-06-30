const mongoose = require('mongoose');

// Globally transform _id -> id (string) on every schema's JSON output,
// so the frontend (built around string ids like "t1", "s1") works unchanged.
mongoose.plugin((schema) => {
  schema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: (doc, ret) => {
      ret.id = ret._id?.toString();
      delete ret._id;
      Object.keys(ret).forEach((key) => {
        if (ret[key] && ret[key]._bsontype === 'ObjectID') {
          ret[key] = ret[key].toString();
        }
      });
      return ret;
    },
  });
});

module.exports = mongoose;

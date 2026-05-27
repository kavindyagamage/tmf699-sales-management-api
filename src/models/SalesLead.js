const mongoose = require("mongoose");

const salesLeadSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },

    href: String,

    name: {
      type: String,
      required: true,
    },
  },
  {
    collection: "salesleads",
    strict: false,
    versionKey: false,
    timestamps: true,

    // Disable Mongoose default virtual id so our TMF id field works properly
    id: false,
  }
);

module.exports =
  mongoose.models.SalesLead || mongoose.model("SalesLead", salesLeadSchema);
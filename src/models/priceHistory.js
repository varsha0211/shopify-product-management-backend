import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
  price: String,
  changedAt: {
    type: Date,
    default: Date.now,
  },
});

const PriceHistorySchema = new mongoose.Schema({
  productId: {
    type: String,
    required: true,
  },
  title: String,
  history: [historySchema],
});

const PriceHistory = mongoose.model("PriceHistory", PriceHistorySchema);

export default PriceHistory;

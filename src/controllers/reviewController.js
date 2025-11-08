const Review = require("../models/Review");

// 📍 Tạo Review mới
exports.createReview = async (req, res) => {
    try {
        const { user, service, rating, comment } = req.body;

        if (!user || !service || !rating) {
            return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });
        }

        const review = new Review({ user, service, rating, comment });
        await review.save();

        res.status(201).json({ message: "Tạo review thành công", review });
    } catch (err) {
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
};

// 📍 Lấy tất cả Review
exports.getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.find().populate("user", "email");
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
};

// 📍 Lấy Review theo ID
exports.getReviewById = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id).populate("user", "email");
        if (!review) return res.status(404).json({ message: "Không tìm thấy review" });
        res.json(review);
    } catch (err) {
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
};

// 📍 Cập nhật Review
exports.updateReview = async (req, res) => {
    try {
        const updated = await Review.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Không tìm thấy review để cập nhật" });
        res.json({ message: "Cập nhật thành công", updated });
    } catch (err) {
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
};

// 📍 Xóa Review
exports.deleteReview = async (req, res) => {
    try {
        const deleted = await Review.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Không tìm thấy review để xóa" });
        res.json({ message: "Xóa thành công" });
    } catch (err) {
        res.status(500).json({ message: "Lỗi server", error: err.message });
    }
};

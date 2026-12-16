
const Enquiry = require("../models/Enquiry");

// 1. PUBLIC: Submit enquiry
exports.createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, courseInterest, message } = req.body;

    if (!name || !email || !phone || !courseInterest) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone and course interest are required",
      });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      courseInterest,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 2. PROTECTED: Get all unclaimed leads
exports.getUnclaimedLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({
      claimedBy: null,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 3. PROTECTED: Claim a lead
exports.claimLead = async (req, res) => {
  try {
    const lead = await Enquiry.findOneAndUpdate(
      {
        _id: req.params.id,
        claimedBy: null,
      },
      {
        $set: {
          claimedBy: req.employee._id,
          claimedAt: new Date(),
        },
      },
      {
        new: true,
      }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found or already claimed",
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead claimed successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 4. PROTECTED: Get my claimed leads
exports.getMyLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({
      claimedBy: req.employee._id,
    }).sort({ claimedAt: -1 });

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const express = require("express");
const crypto = require("crypto");
const SalesLead = require("../models/SalesLead");

const router = express.Router();
const ALLOWED_STATUS = [
  "acknowledged",
  "cancelled",
  "inProgress",
  "pending",
  "accepted",
  "rejected",
];

const ALLOWED_PRIORITY = ["low", "medium", "high"];

const ALLOWED_RATING = ["hot", "warm", "cold"];

const validateSalesLeadPayload = (payload, isCreate = false) => {
  const errors = [];

  if (isCreate && !payload.name) {
    errors.push("name is required");
  }

  if (payload.status && !ALLOWED_STATUS.includes(payload.status)) {
    errors.push(
      `status must be one of: ${ALLOWED_STATUS.join(", ")}`
    );
  }

  if (payload.priority && !ALLOWED_PRIORITY.includes(payload.priority)) {
    errors.push(
      `priority must be one of: ${ALLOWED_PRIORITY.join(", ")}`
    );
  }

  if (payload.rating && !ALLOWED_RATING.includes(payload.rating)) {
    errors.push(
      `rating must be one of: ${ALLOWED_RATING.join(", ")}`
    );
  }

  return errors;
};

/**
 * Remove MongoDB/Mongoose internal fields from API responses.
 */
const cleanSalesLeadResponse = (lead) => {
  if (!lead) return lead;

  const response = lead.toObject ? lead.toObject() : { ...lead };

  delete response._id;
  delete response.createdAt;
  delete response.updatedAt;

  return response;
};

/**
 * Support TMF fields query parameter.
 * Example: /salesLead?fields=id,name,status
 */
const applyFieldsSelection = (data, fields) => {
  if (!fields) return data;

  const selectedFields = fields.split(",").map((field) => field.trim());

  const filterObject = (item) => {
    const filtered = {};

    selectedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(item, field)) {
        filtered[field] = item[field];
      }
    });

    return filtered;
  };

  if (Array.isArray(data)) {
    return data.map(filterObject);
  }

  return filterObject(data);
};

/**
 * Support simple filtering.
 * Examples:
 * /salesLead?status=inProgress
 * /salesLead?rating=hot
 * /salesLead?priority=high
 */
const buildSalesLeadFilters = (query) => {
  const filters = {
    id: { $exists: true, $ne: null },
  };

  const allowedFilters = ["status", "rating", "priority", "type", "name"];

  allowedFilters.forEach((field) => {
    if (query[field]) {
      filters[field] = query[field];
    }
  });

  return filters;
};

/**
 * GET /salesLead
 * List all sales leads
 */
router.get("/", async (req, res) => {
  try {
    const filters = buildSalesLeadFilters(req.query);

    const salesLeads = await SalesLead.find(filters).lean();

    const response = salesLeads.map(cleanSalesLeadResponse);

    res.status(200).json(applyFieldsSelection(response, req.query.fields));
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

/**
 * GET /salesLead/:id
 * Retrieve one sales lead by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const salesLead = await SalesLead.findOne({ id: req.params.id }).lean();

    if (!salesLead) {
      return res.status(404).json({
        error: "Not Found",
        message: "SalesLead not found",
      });
    }

    const response = cleanSalesLeadResponse(salesLead);

    res.status(200).json(applyFieldsSelection(response, req.query.fields));
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

/**
 * POST /salesLead
 * Create a new sales lead
 */
router.post("/", async (req, res) => {
  try {
    const validationErrors = validateSalesLeadPayload(req.body, true);

if (validationErrors.length > 0) {
  return res.status(400).json({
    error: "Bad Request",
    message: "Validation failed",
    details: validationErrors,
  });
}

    const generatedId = req.body.id || crypto.randomUUID();

    const href =
      req.body.href ||
      `${req.protocol}://${req.get(
        "host"
      )}/tmf-api/sales/v4/salesLead/${generatedId}`;

    const newSalesLead = {
      ...req.body,
      id: generatedId,
      href,
      creationDate: req.body.creationDate || new Date().toISOString(),
      status: req.body.status || "inProgress",
      statusChangeDate: req.body.statusChangeDate || new Date().toISOString(),
      "@type": req.body["@type"] || "SalesLead",
    };

    const savedSalesLead = await SalesLead.create(newSalesLead);

    res.status(201).json(cleanSalesLeadResponse(savedSalesLead));
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "Conflict",
        message: "SalesLead with this id already exists",
      });
    }

    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

/**
 * PATCH /salesLead/:id
 * Partially update a sales lead
 */
router.patch("/:id", async (req, res) => {
  try {
    const validationErrors = validateSalesLeadPayload(req.body, false);

if (validationErrors.length > 0) {
  return res.status(400).json({
    error: "Bad Request",
    message: "Validation failed",
    details: validationErrors,
  });
}
    const updatedSalesLead = await SalesLead.findOneAndUpdate(
      { id: req.params.id },
      {
        ...req.body,
        statusChangeDate: new Date().toISOString(),
      },
      { new: true }
    ).lean();

    if (!updatedSalesLead) {
      return res.status(404).json({
        error: "Not Found",
        message: "SalesLead not found",
      });
    }

    res.status(200).json(cleanSalesLeadResponse(updatedSalesLead));
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

/**
 * DELETE /salesLead/:id
 * Delete a sales lead
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedSalesLead = await SalesLead.findOneAndDelete({
      id: req.params.id,
    }).lean();

    if (!deletedSalesLead) {
      return res.status(404).json({
        error: "Not Found",
        message: "SalesLead not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
    });
  }
});

module.exports = router;
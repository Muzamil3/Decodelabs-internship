const { enquiries, getNextId } = require("../data/enquiries");
const { providers } = require("../data/providers");

// POST /api/enquiries   (body already validated by validateEnquiry middleware)
function createEnquiry(req, res) {
  const { providerId, name, phone, message } = req.body;

  const provider = providers.find((p) => p.id === Number(providerId));
  if (!provider) {
    return res.status(404).json({ success: false, error: `No provider found with id ${providerId}` });
  }

  const enquiry = {
    id: getNextId(),
    providerId: Number(providerId),
    providerName: provider.name,
    name: name.trim(),
    phone,
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  enquiries.push(enquiry);

  res.status(201).json({
    success: true,
    message: `Your enquiry was sent to ${provider.name}.`,
    data: enquiry
  });
}

// GET /api/enquiries  (would normally be admin-only behind auth — kept open here for demo purposes)
function getAllEnquiries(req, res) {
  res.status(200).json({ success: true, count: enquiries.length, data: enquiries });
}

module.exports = { createEnquiry, getAllEnquiries };

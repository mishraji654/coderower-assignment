const Configuration = require('../models/Configuration');

exports.getMatrixById = async (req, res) => {
  try {
    const id = req.params.id;
    const doc = await Configuration.findOne({ configId: id }).lean();
    if (!doc) return res.status(404).json({ error: 'config not found' });

    // Contract ke hisab se sirf 2D array return karna hai:
    return res.json(doc.matrix);
  } catch (e) {
    return res.status(500).json({ error: 'server error' });
  }
};

exports.updateRemark = async (req, res) => {
  try {
    const id = req.params.id;
    const { remark } = req.body || {};
    if (typeof remark !== 'string')
      return res.status(400).json({ error: 'remark (string) required' });

    const updated = await Configuration.findOneAndUpdate(
      { configId: id },
      { $set: { remark } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'config not found' });

    // Contract ke hisab se:
    return res.json({ message: 'success' });
  } catch (e) {
    return res.status(500).json({ error: 'server error' });
  }
};

const { nextCode } = require("../models/Counter");
const { HttpError, pick } = require("../utils/helpers");

// Shared list/create/update/delete logic for the hospital records.
function crudController({ Model, fields, code, populate = [], sort = { createdAt: -1 }, beforeSave, beforeDelete }) {
  const findOr404 = async id => {
    const document = await Model.findById(id);
    if (!document) throw new HttpError(404, "Record not found. It may have been deleted.");
    return document;
  };

  const save = async (document, res, status) => {
    if (beforeSave) await beforeSave(document);
    await document.validate();
    if (code && document.isNew) document[code.field] = await nextCode(code.field, code.prefix);
    await document.save();
    await document.populate(populate);
    res.status(status).json(document);
  };

  return {
    list: async (req, res) => {
      res.json(await Model.find().sort(sort).populate(populate));
    },
    create: async (req, res) => {
      const document = new Model(pick(req.body, fields));
      // Placeholder so validation can run before a real ID is taken.
      if (code) document[code.field] = "NEW";
      await save(document, res, 201);
    },
    update: async (req, res) => {
      const document = await findOr404(req.params.id);
      document.set(pick(req.body, fields));
      await save(document, res, 200);
    },
    remove: async (req, res) => {
      const document = await findOr404(req.params.id);
      if (beforeDelete) await beforeDelete(document);
      await document.deleteOne();
      res.status(204).end();
    }
  };
}

module.exports = { crudController };

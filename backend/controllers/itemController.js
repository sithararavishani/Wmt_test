import Item from "../models/Item.js";

// GET all items
export const getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single item
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE item
export const createItem = async (req, res) => {
  try {
    const { name, category, price, description, imageUrl, discountPercentage } = req.body;

    const item = new Item({
      name,
      category,
      price,
      description,
      imageUrl,
      discountPercentage,
    });

    const savedItem = await item.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE item
export const updateItem = async (req, res) => {
  try {
    const { name, category, price, description, imageUrl, discountPercentage } = req.body;

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, category, price, description, imageUrl, discountPercentage },
      { new: true }
    );

    if (!updatedItem) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE item
export const deleteItem = async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ message: "Item not found" });
    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
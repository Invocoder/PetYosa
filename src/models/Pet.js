import mongoose from 'mongoose';

const PetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [1, 'Name cannot be empty'],
      maxlength: [100, 'Name too long'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [0, 'Age cannot be negative'],
      max: [200, 'Age seems unrealistic'],
    },
    species: {
      type: String,
      required: [true, 'Species is required'],
      trim: true,
      enum: {
        values: ['dog', 'cat', 'bird', 'rabbit', 'hamster', 'turtle', 'fish', 'other'],
        message: 'Unsupported species',
      },
      default: 'other',
    },
    vaccinations: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          return Array.isArray(arr) && arr.every(v => typeof v === 'string' && v.trim().length > 0);
        },
        message: 'Vaccinations must be an array of non-empty strings',
      },
      set: (arr) => (arr || []).map(v => v.trim().toLowerCase()),
    },
  },
  { timestamps: true }
);

// Helpful index for vaccination lookups
PetSchema.index({ vaccinations: 1 });

export default mongoose.model('Pet', PetSchema);

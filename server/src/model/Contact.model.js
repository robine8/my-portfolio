const mongoose = require('mongoose');
const { subscribe } = require('node:diagnostics_channel');
const { stripTypeScriptTypes } = require('node:module');
const { type } = require('node:os');

const contactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength:100,

        },
        eamil:{
            type:String,
            required:true,
            trim:true,
            lowercase:true,
            maxlength:254,

        },

        subject: {
            type:String,
            required:true,
            trim:true,
            maxlength:5000,
        },
        message:{
            type:String,
            required:true,
            trim:true,
            maxlength:5000,

        },
        ipAddress: {
            type: String,
            select:false,

        },
        userAgent:{
            type: String,
            select:false,
        },
createdAt: {
  type: String,
  default: () =>
    new Intl.DateTimeFormat('en-ET', {
      timeZone: 'Africa/Addis_Ababa',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date()),
},
    },
    {
        versionKey:false,

    },

);
contactSchema.index({email:1});

module.exports = mongoose.model('Contact', contactSchema)
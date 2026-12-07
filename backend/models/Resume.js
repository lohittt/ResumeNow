import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    title: {
      type: String,
      default: "Untitled Resume"
    },
    public: {
      type: Boolean,
      default: false
    },
    professional_summary: {
      type: String,
      default: ""   
    },
    skills: {
      type: [String],
      default: [],
    },
    personal_info: {
        image: {
            type: String,
            default: "",
        },
        full_name: {
            type: String,
            default: "",
        },
        profession: {
            type: String,   
            default: "",
        },
        email: {
            type: String,
            default: "",
        },
        phone: {
            type: String,
            default: "",
        },
        location : {
            type: String,
            default: "",
        },
    },
    experiences: [
        {
            company: {
                type: String,
                default: "",
        },
        position: {
            type: String,
            default: "",
        },
        start_date: {
            type: Date,
            default: null,
        },
        end_date: {
            type: Date,
            default: null,
        },
        description: {
            type: String,
            default: "",
        },
        is_current: {
            type: Boolean,
            default: false,
        }
    },
],

projects: [
    {
        name: {
            type: String,
            default: "",
        },
        type: {
            type: String,
            default: "",
        },
        description: {
            type: String,
            default: "",
        }
    }
],

education: [
    {
        institution:{type: String},
        degree:{type: String},
        field:{type: String},
        graduation_date:{type: String},
        gpa :{type: String},
    }
],

},{timestamps: true, minimize: false})

const  Resume = mongoose.model('Resume',ResumeSchema);

export default Resume;


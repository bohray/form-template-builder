// Default templates loaded on first visit (when localStorage is empty) so the
// builder demonstrates the product immediately instead of opening blank.
// "Job Application" is the showcase: every field type + multi-level nesting.

export const seedTemplates = [
  {
    id: "tpl-job-application",
    name: "Job Application",
    sections: [
      {
        id: "sec-job-title",
        title: "Candidate Application",
        style: "H1",
        fields: [],
      },
      {
        id: "sec-job-personal",
        title: "Personal Details",
        style: "H2",
        fields: [
          { id: "fld-job-name", label: "Full name", type: "text" },
          { id: "fld-job-email", label: "Email address", type: "text" },
          {
            id: "fld-job-experience",
            label: "Years of experience",
            type: "number",
          },
        ],
      },
      {
        id: "sec-job-role",
        title: "Role Preferences",
        style: "H2",
        fields: [
          {
            id: "fld-job-position",
            label: "Position applying for",
            type: "enum",
            variant: "dropdown",
            options: [
              "Frontend Engineer",
              "Backend Engineer",
              "Full Stack Engineer",
              "Designer",
            ],
          },
          {
            id: "fld-job-workmode",
            label: "Preferred work mode",
            type: "enum",
            variant: "radio",
            options: ["Remote", "Hybrid", "Onsite"],
          },
          {
            id: "fld-job-relocate",
            label: "Willing to relocate?",
            type: "boolean",
          },
        ],
      },
      {
        id: "sec-job-additional",
        title: "Additional",
        style: "H3",
        fields: [
          { id: "fld-job-portfolio", label: "Portfolio URL", type: "text" },
          {
            id: "fld-job-authorized",
            label: "Authorized to work in the country",
            type: "boolean",
          },
        ],
      },
    ],
  },
  {
    id: "tpl-customer-feedback",
    name: "Customer Feedback",
    sections: [
      {
        id: "sec-feedback-main",
        title: "Customer Feedback",
        style: "H1",
        fields: [
          {
            id: "fld-feedback-rating",
            label: "Overall rating",
            type: "enum",
            variant: "radio",
            options: ["Excellent", "Good", "Average", "Poor"],
          },
          { id: "fld-feedback-comments", label: "Comments", type: "text" },
          {
            id: "fld-feedback-recommend",
            label: "Would you recommend us?",
            type: "boolean",
          },
        ],
      },
    ],
  },
  {
    id: "tpl-event-registration",
    name: "Event Registration",
    sections: [
      {
        id: "sec-event-main",
        title: "Event Registration",
        style: "H1",
        fields: [
          { id: "fld-event-name", label: "Attendee name", type: "text" },
          {
            id: "fld-event-ticket",
            label: "Ticket type",
            type: "enum",
            variant: "dropdown",
            options: ["General Admission", "VIP", "Student"],
          },
          { id: "fld-event-parking", label: "Need parking?", type: "boolean" },
        ],
      },
    ],
  },
];

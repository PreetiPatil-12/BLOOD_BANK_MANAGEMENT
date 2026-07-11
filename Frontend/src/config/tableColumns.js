import StatusBadge from "../components/StatusBadge";

/* ===========================
   USERS
=========================== */

export const userColumns = [

    {
        key: "username",
        label: "Username"
    },

    {
        key: "email",
        label: "Email"
    },

    {
        key: "role",
        label: "Role"
    },

    {
        key: "status",
        label: "Status",

        render: (row) => (
            <StatusBadge status={row.status} />
        )
    }

];


/* ===========================
   DONORS
=========================== */

export const donorColumns = [

    {
        key: "donor_name",
        label: "Donor Name"
    },

    {
        key: "blood_group",
        label: "Blood Group"
    },

    {
        key: "phone",
        label: "Phone"
    },

    {
        key: "last_donation_date",
        label: "Last Donation"
    },

    {
        key: "eligibility_status",
        label: "Eligibility",

        render: (row) => (
            <StatusBadge status={row.eligibility_status} />
        )
    }

];


/* ===========================
   DONATIONS
=========================== */

export const donationColumns = [

    {
        key: "donor_id",
        label: "Donor ID"
    },

    {
        key: "donation_date",
        label: "Donation Date"
    },

    {
        key: "blood_group",
        label: "Blood Group"
    },

    {
        key: "quantity_ml",
        label: "Quantity (ml)"
    },

    {
        key: "collection_center",
        label: "Collection Center"
    },

    {
        key: "status",
        label: "Status",

        render: (row) => (
            <StatusBadge status={row.status} />
        )
    }

];


/* ===========================
   BLOOD TESTS
=========================== */

export const testColumns = [

    {
        key: "donation_id",
        label: "Donation ID"
    },

    {
        key: "test_date",
        label: "Test Date"
    },

    {
        key: "hiv_result",
        label: "HIV"
    },

    {
        key: "hepatitis_result",
        label: "Hepatitis"
    },

    {
        key: "malaria_result",
        label: "Malaria"
    },

    {
        key: "overall_status",
        label: "Overall Status",

        render: (row) => (
            <StatusBadge status={row.overall_status} />
        )
    }

];


/* ===========================
   INVENTORY
=========================== */

export const inventoryColumns = [

    {
        key: "donation_id",
        label: "Donation ID"
    },

    {
        key: "blood_group",
        label: "Blood Group"
    },

    {
        key: "quantity_ml",
        label: "Quantity (ml)"
    },

    {
        key: "storage_location",
        label: "Storage Location"
    },

    {
        key: "expiry_date",
        label: "Expiry Date"
    },

    {
        key: "status",
        label: "Status",

        render: (row) => (
            <StatusBadge status={row.status} />
        )
    }

];


/* ===========================
   HOSPITALS
=========================== */

export const hospitalColumns = [

    {
        key: "hospital_name",
        label: "Hospital Name"
    },

    {
        key: "contact_person",
        label: "Contact Person"
    },

    {
        key: "phone",
        label: "Phone"
    },

    {
        key: "email",
        label: "Email"
    },

    {
        key: "address",
        label: "Address"
    }

];


/* ===========================
   BLOOD REQUESTS
=========================== */

export const requestColumns = [

    {
        key: "hospital_id",
        label: "Hospital ID"
    },

    {
        key: "blood_group",
        label: "Blood Group"
    },

    {
        key: "quantity_ml",
        label: "Quantity (ml)"
    },

    {
        key: "request_date",
        label: "Request Date"
    },

    {
        key: "priority",
        label: "Priority"
    },

    {
        key: "status",
        label: "Status",

        render: (row) => (
            <StatusBadge status={row.status} />
        )
    }

];


/* ===========================
   STAFF
=========================== */

export const staffColumns = [

    {
        key: "staff_name",
        label: "Staff Name"
    },

    {
        key: "designation",
        label: "Designation"
    },

    {
        key: "phone",
        label: "Phone"
    },

    {
        key: "email",
        label: "Email"
    },

    {
        key: "user_id",
        label: "User ID"
    }

];


/* ===========================
   BLOOD ISSUES
=========================== */

export const issueColumns = [

    {
        key: "request_id",
        label: "Request ID"
    },

    {
        key: "inventory_id",
        label: "Inventory ID"
    },

    {
        key: "issue_date",
        label: "Issue Date"
    },

    {
        key: "quantity_ml",
        label: "Quantity (ml)"
    },

    {
        key: "issued_by",
        label: "Issued By"
    }

];


/* ===========================
   BLOOD CAMPS
=========================== */

export const campColumns = [

    {
        key: "camp_name",
        label: "Camp Name"
    },

    {
        key: "location",
        label: "Location"
    },

    {
        key: "camp_date",
        label: "Camp Date"
    },

    {
        key: "organizer",
        label: "Organizer"
    },

    {
        key: "expected_donors",
        label: "Expected Donors"
    }

];
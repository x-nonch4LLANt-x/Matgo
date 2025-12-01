/**
 * Route Data for Matgo
 * Contains route codes, saccos, and stops.
 */

const ROUTE_DATA = {
    "111": {
        name: "Ngong Route 111",
        saccos: ["SuperMetro Sacco", "NTVRS"],
        stops: {
            "Ngong_to_CBD_SuperMetro": [
                "Ngong Stage", "Milele Mall", "Zambia", "Total Zambia", "Hilltop", "Vet",
                "Bul Bul", "Bumps", "Shade", "KCB", "Kwa Muchina", "Karen", "Kabwagi",
                "Race Course", "Kenol/Ngong Rd", "Adams", "Uchumi", "CIC", "CBD (Kenya Archives)"
            ],
            "CBD_to_Ngong_SuperMetro": [
                "CBD (Kenya Archives)", "CIC", "Uchumi", "Adams", "Kenol/Ngong Rd",
                "Race Course", "Kabwagi", "Karen", "Kwa Muchina", "KCB", "Shade",
                "Bumps", "Bul Bul", "Vet", "Hilltop", "Total Zambia", "Zambia",
                "Milele Mall", "Ngong Stage"
            ],
            "Ngong_to_CBD_NTVRS": [
                "Ngong Stage", "Milele Mall", "Zambia", "Total Zambia", "Hilltop", "Vet",
                "Bul Bul", "Bumps", "Shade", "KCB", "Kwa Muchina", "Karen", "Kabwagi",
                "Race Course", "Kenol/Ngong Rd", "Adams", "Uchumi", "Kenyatta",
                "National Library", "Agro House"
            ],
            "CBD_to_Ngong_NTVRS": [
                "Agro House", "National Library", "Kenyatta", "Uchumi", "Adams",
                "Kenol/Ngong Rd", "Race Course", "Kabwagi", "Karen", "Kwa Muchina",
                "KCB", "Shade", "Bumps", "Bul Bul", "Vet", "Hilltop", "Total Zambia",
                "Zambia", "Milele Mall", "Ngong Stage"
            ],
            "CBD_to_Ngong_SouthernBypass_NTVRS": [
                "Agro House", "Imara Daima", "Karen", "Kwa Muchina", "Shade", "Bumps",
                "Bul Bul", "Vet", "Hilltop", "Total Zambia", "Zambia", "Mogas",
                "PCEA", "Milele Mall", "Ngong Stage"
            ]
        }
    }
};

// Expose globally
window.ROUTE_DATA = ROUTE_DATA;

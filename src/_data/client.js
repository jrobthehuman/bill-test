module.exports = {
    name: "Bill Deggs, LPC-S",
    email: "bill@fytclinic.com",
    phoneForTel: "5129237716",
    phoneFormatted: "(512) 923-7716",
    title: "Licensed Professional Counselor (LPC)",
    licenseNumber: "TX 82235",
    address: {
        lineOne: "3821 Juniper Trace",
        lineTwo: "Suite 102",
        city: "Bee Cave",
        state: "TX",
        zip: "78738",
        country: "US",
        mapLink: "https://maps.apple.com/place?address=3821+Juniper+Trace%2C+Bee+Cave%2C+TX+78738%2C+United+States&coordinate=30.30783%2C-97.93358&name=3821+Juniper+Trace",
    },
    socials: {
        psychologyToday: "https://www.psychologytoday.com/us/therapists/bill-deggs-lpc-supervisor-fyt-clinic-pllc-bee-cave-tx/750431",
        alma: "https://secure.helloalma.com/providers/bill-deggs/",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    domain: "https://deggscounselorsupervision.com",
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};

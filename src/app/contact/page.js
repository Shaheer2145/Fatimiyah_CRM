// import ContactUs from "../components/ContactUS/ContactUs";
// import PageHero from "../components/PageHero/PageHero";
// import contactHero from "../assets/contactHero.jpg";
// import contactMap from "../assets/contactMap.png";
// import Image from "next/image";

// async function getPageData() {
//     const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
//     const res = await fetch(
//         `${baseUrl}/api/pages/69b27fd16d8bd98f95f20f3f?depth=3&draft=false&locale=undefined&trash=false`,
//         {
//             next: { revalidate: 60 },
//         }
//     );
//     if (!res.ok) return null;
//     return res.json();
// }

// export default async function ContactPage() {
//     const data = await getPageData();

//     if (!data) return <div>Error loading page content.</div>;

//     return (
//         <main >
//             <PageHero
//                 title="Contact Us"
//                 description="Contact Fatimiyah Hospital for appointments, inquiries, and assistance"
//                 image={contactHero}
//                 breadcrumb="Contact Us"
//                 variant="contact"
//                 className={styles.heroImage}
//             />

//             <ContactUs contactData={data} />

//             {/* Location & Directions Section */}
//             <section style={styles.section} class="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
//                 <div>
//                     <p style={styles.eyebrow}>
//                         FIND US <span><svg width="46" height="14" viewBox="0 0 46 14" fill="none" xmlns="http://www.w3.org/2000/svg">
//                             <path d="M1 6.4804C3.46533 6.4804 7.91736 6.4804 10.2883 6.14559C14.0507 5.61428 14.0669 3.42314 14.3021 3.01875C14.5581 2.57864 14.9679 3.9971 15.26 4.57783C15.5937 5.24133 15.6319 5.86586 15.8665 6.38184C16.1034 6.90283 16.2959 7.57228 16.4337 8.10518C16.5638 8.60821 17.0772 9.05453 17.1968 9.49128C17.3817 10.1662 17.4314 7.77326 17.7036 7.11041C17.9483 6.51446 18.8369 6.06491 19.2093 5.50013C19.6231 4.87272 20.01 4.16523 20.2657 3.50334C20.3745 3.22172 20.559 2.97093 20.715 2.90522C21.6168 2.52546 21.223 4.544 21.5169 5.14164C21.8145 5.74697 22.0442 6.47654 22.182 7.23457C22.3033 7.90158 22.7856 8.31438 23.276 8.81345C23.4032 8.94291 23.452 9.11831 23.5306 9.0729C24.3745 8.58528 24.1159 7.22636 25.1113 6.08182C25.8581 5.22313 26.3848 4.48603 26.6593 3.85795C26.9473 3.19889 26.9338 2.74578 26.9532 2.56799C27.0551 1.63142 28.3767 6.20792 28.907 7.87714C29.2079 8.82431 29.6952 9.64519 30.0672 10.2719L30.0807 10.2947C30.5374 11.0642 30.8814 11.9195 31.2521 12.6432C31.4135 12.9583 31.5841 13.1438 31.6832 12.8597C32.0372 11.8453 31.9771 10.4798 32.3273 9.24392C32.7678 7.68909 33.501 6.03785 33.9304 4.62227C34.3526 3.23015 34.7914 2.55543 35.1252 1.28334C35.1973 1.00858 35.2231 0.847074 35.3205 1.21136C36.1102 4.16573 35.8871 6.34706 36.0056 6.9616C36.031 7.0933 36.1217 7.21863 36.2971 7.23651C37.295 7.33822 37.7641 6.25816 38.1354 5.8847C38.4298 5.58866 38.7812 6.51132 39.0346 6.67269C39.5734 7.01578 40.1104 6.06201 40.3837 6.07747C40.672 6.09377 40.9304 6.47944 41.4765 6.60843C42.8051 6.57703 44.0592 6.54514 44.5079 6.49683C44.7243 6.4804 44.9179 6.4804 45 6.57703" stroke-width="2" stroke-linecap="round" stroke="#D0474F" />
//                         </svg>
//                         </span>
//                     </p>
//                     <h2 style={styles.title}>Location &amp; Directions</h2>
//                     <p style={styles.subtitle}>
//                         We are centrally located in Karachi, making our secondary healthcare
//                         services easily accessible to patients across the city.
//                     </p>
//                 </div>

//                 <div style={styles.locGrid}>
//                     <div style={styles.mapWrap}>
//                         <Image
//                             src={contactMap}
//                             alt="contact-map"
//                             style={styles.mapImage}
//                         />
//                     </div>

//                     <div style={styles.locCard}>
//                         <div>
//                             <h3 style={styles.locCardTitle}>Hospital Address</h3>
//                             <p style={styles.locAddress}>
//                                 272/2-3 Britto Rd, Soldier Bazaar Garden East Karachi, Sindh
//                                 74400, Pakistan
//                             </p>

//                             <div style={styles.contactRow}>
//                                 <div>
//                                     <h4 style={styles.label}>Main Helpline</h4>
//                                     <p style={styles.value}>021-111-012-014</p>
//                                 </div>
//                                 <div>
//                                     <h4 style={styles.label}>Appointment Numbers</h4>
//                                     <p style={styles.value}>021-32226631 | 021-32226652</p>
//                                 </div>
//                             </div>

//                             <div style={styles.landmarks}>
//                                 <h4 style={styles.label}>Nearby Landmarks</h4>
//                                 <p style={styles.value}>Just 5 mins from Numaish Chowrangi</p>
//                             </div>
//                         </div>

//                         <div style={styles.btnGroup}>
//                             <a
//                                 href="https://www.google.com/maps/dir/?api=1&destination=272/2-3+Britto+Rd+Soldier+Bazaar+Garden+East+Karachi"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 style={styles.btnPrimary}
//                             >
//                                 Get Directions
//                             </a>
//                             <a
//                                 href="https://maps.google.com/?q=272/2-3+Britto+Rd+Soldier+Bazaar+Garden+East+Karachi"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 style={styles.btnSecondary}
//                             >
//                                 Open in Google Maps
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Visitor Information Section */}
//             <VisitorInformation />
//         </main>
//     );
// }

// function VisitorInformation() {
//     return (
//         <section class="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="visitor-heading">
//             <p style={styles.eyebrow}>Plan Your Visit <span>
//                 <svg width="46" height="14" viewBox="0 0 46 14" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <path d="M1 6.4804C3.46533 6.4804 7.91736 6.4804 10.2883 6.14559C14.0507 5.61428 14.0669 3.42314 14.3021 3.01875C14.5581 2.57864 14.9679 3.9971 15.26 4.57783C15.5937 5.24133 15.6319 5.86586 15.8665 6.38184C16.1034 6.90283 16.2959 7.57228 16.4337 8.10518C16.5638 8.60821 17.0772 9.05453 17.1968 9.49128C17.3817 10.1662 17.4314 7.77326 17.7036 7.11041C17.9483 6.51446 18.8369 6.06491 19.2093 5.50013C19.6231 4.87272 20.01 4.16523 20.2657 3.50334C20.3745 3.22172 20.559 2.97093 20.715 2.90522C21.6168 2.52546 21.223 4.544 21.5169 5.14164C21.8145 5.74697 22.0442 6.47654 22.182 7.23457C22.3033 7.90158 22.7856 8.31438 23.276 8.81345C23.4032 8.94291 23.452 9.11831 23.5306 9.0729C24.3745 8.58528 24.1159 7.22636 25.1113 6.08182C25.8581 5.22313 26.3848 4.48603 26.6593 3.85795C26.9473 3.19889 26.9338 2.74578 26.9532 2.56799C27.0551 1.63142 28.3767 6.20792 28.907 7.87714C29.2079 8.82431 29.6952 9.64519 30.0672 10.2719L30.0807 10.2947C30.5374 11.0642 30.8814 11.9195 31.2521 12.6432C31.4135 12.9583 31.5841 13.1438 31.6832 12.8597C32.0372 11.8453 31.9771 10.4798 32.3273 9.24392C32.7678 7.68909 33.501 6.03785 33.9304 4.62227C34.3526 3.23015 34.7914 2.55543 35.1252 1.28334C35.1973 1.00858 35.2231 0.847074 35.3205 1.21136C36.1102 4.16573 35.8871 6.34706 36.0056 6.9616C36.031 7.0933 36.1217 7.21863 36.2971 7.23651C37.295 7.33822 37.7641 6.25816 38.1354 5.8847C38.4298 5.58866 38.7812 6.51132 39.0346 6.67269C39.5734 7.01578 40.1104 6.06201 40.3837 6.07747C40.672 6.09377 40.9304 6.47944 41.4765 6.60843C42.8051 6.57703 44.0592 6.54514 44.5079 6.49683C44.7243 6.4804 44.9179 6.4804 45 6.57703" stroke-width="2" stroke-linecap="round" stroke="#D0474F" />
//                 </svg>

//             </span></p>
//             <div style={styles.visHeadingWrap}>
//                 <h2 id="visitor-heading" style={styles.title}>
//                     Visitor Information
//                 </h2>
//             </div>
//             <p style={styles.subtitle}>
//                 Keep track of open consultation timings and visiting policies to ensure a
//                 seamless experience for your patient.
//             </p>

//             <div style={styles.visGrid}>
//                 <div style={styles.visCard}>
//                     <div style={styles.visIconBox} aria-hidden="true">
//                         <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
//                             <rect width="48" height="48" rx="24" fill="#E6F0FD" />
//                             <path d="M24.0008 17.9993V23.9998L28.0011 26M34.0016 23.9998C34.0016 29.5231 29.5241 34.0006 24.0008 34.0006C18.4775 34.0006 14 29.5231 14 23.9998C14 18.4765 18.4775 13.999 24.0008 13.999C29.5241 13.999 34.0016 18.4765 34.0016 23.9998Z" stroke-width="2" stroke-linecap="round" stroke="#174C63" />
//                         </svg>

//                     </div>
//                     <h3 style={styles.visCardTitle}>Hospital OPD Timings</h3>
//                     <div style={styles.visHighlight}>8:00 AM - 10:00 PM</div>
//                     <div style={styles.visSubnote}>Monday to Saturday</div>
//                 </div>

//                 <div style={styles.visCard}>
//                     <div style={styles.visIconBox} aria-hidden="true">
//                         <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
//                             <rect width="48" height="48" rx="24" fill="#E6F0FD" />
//                             <path d="M28.0011 33V31C28.0011 29.9391 27.5797 28.9217 26.8295 28.1716C26.0792 27.4214 25.0618 27 24.0008 27H18.0003C16.9394 27 15.9219 27.4214 15.1717 28.1716C14.4215 28.9217 14 29.9391 14 31V33M28.0011 15.1279C28.8589 15.3503 29.6186 15.8512 30.161 16.552C30.7033 17.2528 30.9976 18.1138 30.9976 18.9999C30.9976 19.886 30.7033 20.7471 30.161 21.4479C29.6186 22.1487 28.8589 22.6496 28.0011 22.8719M34.0016 32.9999V30.9999C34.0009 30.1136 33.7059 29.2527 33.1629 28.5522C32.6199 27.8517 31.8596 27.3515 31.0014 27.1299M25.0009 19C25.0009 21.2091 23.2099 23 21.0006 23C18.7912 23 17.0002 21.2091 17.0002 19C17.0002 16.7909 18.7912 15 21.0006 15C23.2099 15 25.0009 16.7909 25.0009 19Z" stroke-width="2" stroke-linecap="round" stroke="#174C63" />
//                         </svg>

//                     </div>
//                     <h3 style={styles.visCardTitle}>Patient Visiting Hours</h3>
//                     <div style={styles.visHighlight}>2:00 PM - 4:00 PM</div>
//                     <div style={styles.visSubnote}>6:00 PM - 8:00 PM Daily</div>
//                 </div>

//                 <div style={styles.visCard}>
//                     <div style={styles.visIconBox} aria-hidden="true">
//                         <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
//                             <rect width="48" height="48" rx="24" fill="#E6F0FD" />
//                             <path d="M25.8329 28.5682C26.0395 28.663 26.2722 28.6847 26.4927 28.6296C26.7132 28.5746 26.9084 28.446 27.046 28.2652L27.4011 27.8001C27.5874 27.5517 27.829 27.3501 28.1067 27.2112C28.3844 27.0724 28.6907 27.0001 29.0012 27.0001H32.0014C32.5319 27.0001 33.0407 27.2108 33.4158 27.5859C33.7909 27.961 34.0016 28.4697 34.0016 29.0002V32.0005C34.0016 32.5309 33.7909 33.0397 33.4158 33.4148C33.0407 33.7899 32.5319 34.0006 32.0014 34.0006C27.2272 34.0006 22.6484 32.104 19.2725 28.7281C15.8966 25.3522 14 20.7735 14 15.9992C14 15.4687 14.2107 14.96 14.5858 14.5849C14.9609 14.2098 15.4697 13.999 16.0002 13.999H19.0004C19.5309 13.999 20.0396 14.2098 20.4147 14.5849C20.7898 14.96 21.0006 15.4687 21.0006 15.9992V18.9994C21.0006 19.3099 20.9283 19.6162 20.7894 19.8939C20.6505 20.1717 20.4489 20.4132 20.2005 20.5996L19.7325 20.9506C19.5489 21.0908 19.4195 21.2902 19.3662 21.515C19.313 21.7398 19.3392 21.976 19.4404 22.1837C20.8072 24.9598 23.0551 27.2049 25.8329 28.5682Z" stroke-width="2" stroke-linecap="round" stroke="#174C63" />
//                         </svg>

//                     </div>
//                     <h3 style={styles.visCardTitle}>Main Reception</h3>
//                     <div style={styles.visHighlight}>24/7 Availability</div>
//                     <div style={styles.visSubnote}>For emergency walk-ins &amp; queries</div>
//                 </div>

//                 <div style={styles.visCard}>
//                     <div style={styles.visIconBox} aria-hidden="true">
//                         <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
//                             <rect width="48" height="48" rx="24" fill="#E6F0FD" />
//                             <path d="M25.999 13.999H17.9998C17.4694 13.999 16.9608 14.2098 16.5857 14.5849C16.2107 14.96 16 15.4687 16 15.9992V32.0005C16 32.5309 16.2107 33.0397 16.5857 33.4148C16.9608 33.7899 17.4694 34.0006 17.9998 34.0006H29.9986C30.529 34.0006 31.0376 33.7899 31.4127 33.4148C31.7877 33.0397 31.9984 32.5309 31.9984 32.0005V19.9995M25.999 13.999C26.3155 13.9985 26.629 14.0606 26.9214 14.1818C27.2139 14.303 27.4794 14.4808 27.7028 14.7051L31.2905 18.2934C31.5153 18.5169 31.6936 18.7828 31.8151 19.0756C31.9366 19.3684 31.9989 19.6824 31.9984 19.9995M25.999 13.999V18.9994C25.999 19.2647 26.1043 19.519 26.2919 19.7066C26.4794 19.8941 26.7337 19.9995 26.9989 19.9995L31.9984 19.9995M21.9994 20.9996H19.9996M27.9988 24.9999H19.9996M27.9988 29.0002H19.9996" stroke-width="2" stroke-linecap="round" stroke="#174C63" />
//                         </svg>

//                     </div>
//                     <h3 style={styles.visCardTitle}>Visitor Guidelines</h3>
//                     <div style={styles.visHighlight}>ID Check Required</div>
//                     <div style={styles.visSubnote}>Max 1 companion per patient</div>
//                 </div>
//             </div>
//         </section>
//     );
// }

// const styles = {


//     eyebrow: {
//         fontSize: "11px",
//         fontWeight: 700,
//         letterSpacing: "0.08em",
//         textTransform: "uppercase",
//         color: "#ef4444",
//         marginBottom: "6px",
//         fontSize: "20px",
//         fontFamily: 'Poppins'

//     },

//     title: {
//         fontSize: "32px",
//         fontWeight: 700,
//         letterSpacing: "-0.02em",
//         margin: "0 0 8px 0",
//     },

//     subtitle: {
//         fontSize: "14px",
//         color: "#64748b",
//         marginBottom: "28px",
//     },

//     /* Location & Directions Styles */
//     locGrid: {
//         display: "grid",
//         gridTemplateColumns: "1.45fr 1fr",
//         gap: "24px",
//     },

//     mapWrap: {
//         borderRadius: "12px",
//         overflow: "hidden",
//         border: "1px solid #e2e8f0",
//         minHeight: "320px",
//     },

//     mapImage: {
//         width: "100%",
//         height: "100%",
//         objectFit: "cover",
//         display: "block",
//     },

//     locCard: {
//         backgroundColor: "#ffffff",
//         border: "1px solid #e2e8f0",
//         borderRadius: "12px",
//         padding: "28px",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "space-between",
//     },

//     locCardTitle: {
//         fontSize: "20px",
//         fontWeight: 700,
//         marginBottom: "10px",
//     },

//     locAddress: {
//         fontSize: "13.5px",
//         color: "#64748b",
//         lineHeight: 1.5,
//         marginBottom: "22px",
//     },

//     contactRow: {
//         display: "grid",
//         gridTemplateColumns: "1fr 1fr",
//         gap: "16px",
//         marginBottom: "20px",
//     },

//     label: {
//         fontSize: "12px",
//         fontWeight: 600,
//         color: "#0f172a",
//         margin: "0 0 4px 0",
//     },

//     value: {
//         fontSize: "12.5px",
//         color: "#64748b",
//         margin: 0,
//     },

//     landmarks: {
//         marginBottom: "24px",
//     },

//     btnGroup: {
//         display: "flex",
//         gap: "12px",
//         flexWrap: "wrap",
//     },

//     btnPrimary: {
//         display: "inline-flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "10px 16px",
//         borderRadius: "8px",
//         backgroundColor: "#ef4444",
//         color: "#ffffff",
//         fontSize: "13px",
//         fontWeight: 600,
//         textDecoration: "none",
//     },

//     btnSecondary: {
//         display: "inline-flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "10px 16px",
//         borderRadius: "8px",
//         backgroundColor: "#ffffff",
//         color: "#0f172a",
//         border: "1px solid #e2e8f0",
//         fontSize: "13px",
//         fontWeight: 600,
//         textDecoration: "none",
//     },

//     /* Visitor Information Styles */
//     visHeadingWrap: {
//         display: "inline-block",
//         borderRadius: "6px",
//         marginBottom: "8px",
//     },

//     visGrid: {
//         display: "grid",
//         gridTemplateColumns: "repeat(4, 1fr)",
//         gap: "18px",
//     },

//     visCard: {
//         backgroundColor: "#ffffff",
//         border: "1px solid #e2e8f0",
//         borderRadius: "12px",
//         padding: "28px",
//         // height: "230px",
//     },

//     visIconBox: {
//         width: "34px",
//         height: "34px",
//         borderRadius: "8px",
//         backgroundColor: "#eff6ff",
//         color: "#2563eb",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         fontSize: "16px",
//         marginBottom: "18px",
//     },

//     visCardTitle: {
//         fontSize: "15px",
//         fontWeight: 700,
//         marginBottom: "8px",
//     },

//     visHighlight: {
//         fontSize: "13px",
//         fontWeight: 600,
//         color: "#ef4444",
//         marginBottom: "4px",
//     },

//     visSubnote: {
//         fontSize: "12.5px",
//         color: "#64748b",
//     },
//     heroImage: {
//         width: "100%",
//         height: "360px",
//         objectFit: "cover",
//         objectPosition: "right center",
//     },
// };












import ContactUs from "../components/ContactUS/ContactUs";
import PageHero from "../components/PageHero/PageHero";
import contactHero from "../assets/contactHero.jpg";
import contactMap from "../assets/contactMap.png";
import Image from "next/image";

export const metadata = {
    title: "Contact Us | Fatimiyah Hospital",
    description:
        "Contact Fatimiyah Hospital for appointments, inquiries, and assistance.",
};

function SectionEyebrow({ children }) {
    return (
        <p className="mb-2 flex items-center gap-2 font-poppins text-xl font-bold uppercase tracking-wider text-red-500">
            {children}
            <svg
                width="46"
                height="14"
                viewBox="0 0 46 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    d="M1 6.4804C3.46533 6.4804 7.91736 6.4804 10.2883 6.14559C14.0507 5.61428 14.0669 3.42314 14.3021 3.01875C14.5581 2.57864 14.9679 3.9971 15.26 4.57783C15.5937 5.24133 15.6319 5.86586 15.8665 6.38184C16.1034 6.90283 16.2959 7.57228 16.4337 8.10518C16.5638 8.60821 17.0772 9.05453 17.1968 9.49128C17.3817 10.1662 17.4314 7.77326 17.7036 7.11041C17.9483 6.51446 18.8369 6.06491 19.2093 5.50013C19.6231 4.87272 20.01 4.16523 20.2657 3.50334C20.3745 3.22172 20.559 2.97093 20.715 2.90522C21.6168 2.52546 21.223 4.544 21.5169 5.14164C21.8145 5.74697 22.0442 6.47654 22.182 7.23457C22.3033 7.90158 22.7856 8.31438 23.276 8.81345C23.4032 8.94291 23.452 9.11831 23.5306 9.0729C24.3745 8.58528 24.1159 7.22636 25.1113 6.08182C25.8581 5.22313 26.3848 4.48603 26.6593 3.85795C26.9473 3.19889 26.9338 2.74578 26.9532 2.56799C27.0551 1.63142 28.3767 6.20792 28.907 7.87714C29.2079 8.82431 29.6952 9.64519 30.0672 10.2719L30.0807 10.2947C30.5374 11.0642 30.8814 11.9195 31.2521 12.6432C31.4135 12.9583 31.5841 13.1438 31.6832 12.8597C32.0372 11.8453 31.9771 10.4798 32.3273 9.24392C32.7678 7.68909 33.501 6.03785 33.9304 4.62227C34.3526 3.23015 34.7914 2.55543 35.1252 1.28334C35.1973 1.00858 35.2231 0.847074 35.3205 1.21136C36.1102 4.16573 35.8871 6.34706 36.0056 6.9616C36.031 7.0933 36.1217 7.21863 36.2971 7.23651C37.295 7.33822 37.7641 6.25816 38.1354 5.8847C38.4298 5.58866 38.7812 6.51132 39.0346 6.67269C39.5734 7.01578 40.1104 6.06201 40.3837 6.07747C40.672 6.09377 40.9304 6.47944 41.4765 6.60843C42.8051 6.57703 44.0592 6.54514 44.5079 6.49683C44.7243 6.4804 44.9179 6.4804 45 6.57703"
                    stroke="#D0474F"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </svg>
        </p>
    );
}

export default function ContactPage() {
    return (
        <main>
            <PageHero
                title="Contact Us"
                description="Contact Fatimiyah Hospital for appointments, inquiries, and assistance"
                image={contactHero}
                breadcrumb="Contact Us"
                variant="contact"
            />

            <ContactUs />

            {/* Location & Directions Section */}
            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
                <div className="mb-8">
                    <SectionEyebrow>Find Us</SectionEyebrow>

                    <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">
                        Location &amp; Directions
                    </h2>

                    <p className="mb-7 max-w-2xl text-sm leading-relaxed text-slate-500">
                        We are centrally located in Karachi, making our secondary
                        healthcare services easily accessible to patients across
                        the city.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr]">
                    <div className="min-h-[320px] overflow-hidden rounded-xl border border-slate-200">
                        <Image
                            src={contactMap}
                            alt="Fatimiyah Hospital location map"
                            className="h-full min-h-[320px] w-full object-cover"
                            sizes="(max-width: 1024px) 100vw, 60vw"
                        />
                    </div>

                    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
                        <div>
                            <h3 className="mb-2 text-xl font-bold text-slate-900">
                                Hospital Address
                            </h3>

                            <p className="mb-6 text-sm leading-relaxed text-slate-500">
                                272/2-3 Britto Rd, Soldier Bazaar Garden East
                                Karachi, Sindh 74400, Pakistan
                            </p>

                            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <h4 className="mb-1 text-xs font-semibold text-slate-900">
                                        Main Helpline
                                    </h4>
                                    <p className="text-xs text-slate-500">
                                        021-111-012-014
                                    </p>
                                </div>

                                <div>
                                    <h4 className="mb-1 text-xs font-semibold text-slate-900">
                                        Appointment Numbers
                                    </h4>
                                    <p className="text-xs text-slate-500">
                                        021-32226631 | 021-32226652
                                    </p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h4 className="mb-1 text-xs font-semibold text-slate-900">
                                    Nearby Landmarks
                                </h4>
                                <p className="text-xs text-slate-500">
                                    Just 5 mins from Numaish Chowrangi
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href="https://www.google.com/maps/dir/?api=1&destination=272/2-3+Britto+Rd+Soldier+Bazaar+Garden+East+Karachi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
                            >
                                Get Directions
                            </a>

                            <a
                                href="https://maps.google.com/?q=272/2-3+Britto+Rd+Soldier+Bazaar+Garden+East+Karachi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
                            >
                                Open in Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <VisitorInformation />
        </main>
    );
}

function VisitorInformation() {
    const visitorCards = [
        {
            title: "Hospital OPD Timings",
            highlight: "8:00 AM - 10:00 PM",
            note: "Monday to Saturday",
            icon: (
                <path
                    d="M24.0008 17.9993V23.9998L28.0011 26M34.0016 23.9998C34.0016 29.5231 29.5241 34.0006 24.0008 34.0006C18.4775 34.0006 14 29.5231 14 23.9998C14 18.4765 18.4775 13.999 24.0008 13.999C29.5241 13.999 34.0016 18.4765 34.0016 23.9998Z"
                    stroke="#174C63"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            ),
        },
        {
            title: "Patient Visiting Hours",
            highlight: "2:00 PM - 4:00 PM",
            note: "6:00 PM - 8:00 PM Daily",
            icon: (
                <path
                    d="M28.0011 33V31C28.0011 29.9391 27.5797 28.9217 26.8295 28.1716C26.0792 27.4214 25.0618 27 24.0008 27H18.0003C16.9394 27 15.9219 27.4214 15.1717 28.1716C14.4215 28.9217 14 29.9391 14 31V33M28.0011 15.1279C28.8589 15.3503 29.6186 15.8512 30.161 16.552C30.7033 17.2528 30.9976 18.1138 30.9976 18.9999C30.9976 19.886 30.7033 20.7471 30.161 21.4479C29.6186 22.1487 28.8589 22.6496 28.0011 22.8719M34.0016 32.9999V30.9999C34.0009 30.1136 33.7059 29.2527 33.1629 28.5522C32.6199 27.8517 31.8596 27.3515 31.0014 27.1299M25.0009 19C25.0009 21.2091 23.2099 23 21.0006 23C18.7912 23 17.0002 21.2091 17.0002 19C17.0002 16.7909 18.7912 15 21.0006 15C23.2099 15 25.0009 16.7909 25.0009 19Z"
                    stroke="#174C63"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            ),
        },
        {
            title: "Main Reception",
            highlight: "24/7 Availability",
            note: "For emergency walk-ins & queries",
            icon: (
                <path
                    d="M25.8329 28.5682C26.0395 28.663 26.2722 28.6847 26.4927 28.6296C26.7132 28.5746 26.9084 28.446 27.046 28.2652L27.4011 27.8001C27.5874 27.5517 27.829 27.3501 28.1067 27.2112C28.3844 27.0724 28.6907 27.0001 29.0012 27.0001H32.0014C32.5319 27.0001 33.0407 27.2108 33.4158 27.5859C33.7909 27.961 34.0016 28.4697 34.0016 29.0002V32.0005C34.0016 32.5309 33.7909 33.0397 33.4158 33.4148C33.0407 33.7899 32.5319 34.0006 32.0014 34.0006C27.2272 34.0006 22.6484 32.104 19.2725 28.7281C15.8966 25.3522 14 20.7735 14 15.9992C14 15.4687 14.2107 14.96 14.5858 14.5849C14.9609 14.2098 15.4697 13.999 16.0002 13.999H19.0004C19.5309 13.999 20.0396 14.2098 20.4147 14.5849C20.7898 14.96 21.0006 15.4687 21.0006 15.9992V18.9994C21.0006 19.3099 20.9283 19.6162 20.7894 19.8939C20.6505 20.1717 20.4489 20.4132 20.2005 20.5996L19.7325 20.9506C19.5489 21.0908 19.4195 21.2902 19.3662 21.515C19.313 21.7398 19.3392 21.976 19.4404 22.1837C20.8072 24.9598 23.0551 27.2049 25.8329 28.5682Z"
                    stroke="#174C63"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            ),
        },
        {
            title: "Visitor Guidelines",
            highlight: "ID Check Required",
            note: "Max 1 companion per patient",
            icon: (
                <path
                    d="M25.999 13.999H17.9998C17.4694 13.999 16.9608 14.2098 16.5857 14.5849C16.2107 14.96 16 15.4687 16 15.9992V32.0005C16 32.5309 16.2107 33.0397 16.5857 33.4148C16.9608 33.7899 17.4694 34.0006 17.9998 34.0006H29.9986C30.529 34.0006 31.0376 33.7899 31.4127 33.4148C31.7877 33.0397 31.9984 32.5309 31.9984 32.0005V19.9995M25.999 13.999C26.3155 13.9985 26.629 14.0606 26.9214 14.1818C27.2139 14.303 27.4794 14.4808 27.7028 14.7051L31.2905 18.2934C31.5153 18.5169 31.6936 18.7828 31.8151 19.0756C31.9366 19.3684 31.9989 19.6824 31.9984 19.9995M25.999 13.999V18.9994C25.999 19.2647 26.1043 19.519 26.2919 19.7066C26.4794 19.8941 26.7337 19.9995 26.9989 19.9995L31.9984 19.9995M21.9994 20.9996H19.9996M27.9988 24.9999H19.9996M27.9988 29.0002H19.9996"
                    stroke="#174C63"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            ),
        },
    ];

    return (
        <section
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
            aria-labelledby="visitor-heading"
        >
            <SectionEyebrow>Plan Your Visit</SectionEyebrow>

            <div className="mb-2 inline-block rounded-md">
                <h2
                    id="visitor-heading"
                    className="text-3xl font-bold tracking-tight text-slate-900"
                >
                    Visitor Information
                </h2>
            </div>

            <p className="mb-7 max-w-2xl text-sm leading-relaxed text-slate-500">
                Keep track of open consultation timings and visiting policies
                to ensure a seamless experience for your patient.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {visitorCards.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
                    >
                        <div
                            className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6F0FD]"
                            aria-hidden="true"
                        >
                            <svg
                                width="48"
                                height="48"
                                viewBox="0 0 48 48"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <rect
                                    width="48"
                                    height="48"
                                    rx="24"
                                    fill="#E6F0FD"
                                />
                                {card.icon}
                            </svg>
                        </div>

                        <h3 className="mb-2 text-base font-bold text-slate-900">
                            {card.title}
                        </h3>

                        <div className="mb-1 text-sm font-semibold text-red-500">
                            {card.highlight}
                        </div>

                        <div className="text-xs text-slate-500">
                            {card.note}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

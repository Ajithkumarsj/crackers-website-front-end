/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebarBg: '#374151',       // dark slate gray for sidebar background
        sidebarHoverBg: '#374151',  // lighter slate for hover background
        sidebarActiveBg: '#F59E0B', // amber-400 for active background
        sidebarText: '#D1D5DB',     // gray-300 for normal text
        sidebarTextHover: '#FBBF24',// amber-300 for hover text
        sidebarTextActive: '#1F2937', // dark text on active bg
        sidebarIcon: '#FBBF24', 
        title: 'red',    // amber-300 for icons
        headerBg: 'white',         
        headerHoverBg: '#1D4ED8',     // blue-700 - darker blue hover
        headerIcon: '#FFFFFF',        // white icons
        headerTextPrimary: 'black', // blue-100 - light text for contrast
        headerTextSecondary: '#93C5FD', // blue-300 - lighter blue highlights
        logoBg: '#1E40AF',            // blue-800 - dark blue circle behind user icon
        dropdownBg: '#FFFFFF',        // white dropdown background
        dropdownTextPrimary: '#1E293B', // gray-900 - dark text in dropdown
        dropdownTextSecondary: '#64748B', // gray-500 - muted text in dropdown
        dropdownHoverBg: '#E0E7FF',  // blue-100 - light hover background in dropdown
      },
    },
    
  },
  plugins: [],
}




// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }


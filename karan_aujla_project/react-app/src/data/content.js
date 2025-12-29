export const albums = [
    {
        id: 'bac', title: 'BacTHAfucUP', year: 2021, type: 'Studio album', tracks: [
            { title: 'Chu Gon Do?', time: '3:40' },
            { title: 'Click That B Kickin It', time: '3:10' }
        ], credits: { producer: 'Tru Skool' }
    },
    {
        id: 'mm', title: 'Making Memories', year: 2023, type: 'Album (with Ikky)', tracks: [
            { title: 'For a Reason', time: '3:25' },
            { title: 'On Top', time: '3:55' }
        ], credits: { producer: 'Ikky' }
    },
    {
        id: 'sd', title: 'Street Dreams', year: 2024, type: 'Collab album (with Divine)', tracks: [
            { title: 'Goin\' Off', time: '3:30' },
            { title: 'Wavy', time: '3:05' }
        ], credits: { producer: 'Various' }
    }
];

export const hitTracks = [
    { title: 'Hint', year: 2022, duration: '3:12', album: 'Single', views: '150M+' },
    { title: 'Courtside', year: 2023, duration: '2:58', album: 'Single', views: '120M+' },
    { title: '2 AM', year: 2023, duration: '3:05', album: 'Single', views: '200M+' },
    { title: 'Tauba Tauba', year: 2024, duration: '3:15', album: 'Single', views: '80M+' },
    { title: 'MF\'n Gabru', year: 2022, duration: '2:45', album: 'Single', views: '90M+' }
];

export const tours = [
    { date: '2026-01-15', venue: 'Royal Albert Hall', city: 'London, UK', country: 'UK', tickets: '/ticket.html' },
    { date: '2026-02-07', venue: 'Madison Square Garden', city: 'New York, USA', country: 'USA', tickets: '/ticket.html' },
    { date: '2026-02-20', venue: 'The Forum', city: 'Los Angeles, USA', country: 'USA', tickets: '/ticket.html' },
    { date: '2026-03-05', venue: 'Nehru Stadium', city: 'New Delhi, IN', country: 'India', tickets: '/ticket.html' },
    { date: '2026-03-18', venue: 'Rogers Arena', city: 'Vancouver, CA', country: 'Canada', tickets: '/ticket.html' }
];

export const tourNotesByCountry = {
    'All Shows': 'Upcoming tour dates across all regions. Use the filters above to check for shows near you and see notes.',
    'UK': 'UK shows managed by [UK Promoter]. Age 14+. Doors open 2 hours before showtime.',
    'USA': 'US tour presented by [US Management]. Ticketmaster handles ticketing. All ages.',
    'India': 'India shows are special events. Age 16+. Contact Delhi management for collabs.',
    'Canada': 'Canadian dates by main management team. Check for local Punjabi support acts.'
};

export const members = [
    { name: 'Karan Aujla', role: 'Lead artist, songwriter', initials: 'KA', bio: 'Primary artist and songwriter.' },
    { name: 'Ikky', role: 'Producer & collaborator', initials: 'IK', bio: 'Frequent collaborator and producer.' },
    { name: 'Tru Skool', role: 'Producer', initials: 'TS', bio: 'Worked on earlier album productions.' }
];

// Updated image paths to reference public folder (root relative)
export const gallery = [
    { id: 1, src: '/aujla2.jpeg', alt: 'Karan Aujla promotional shot in studio' },
    { id: 2, src: '/aujla3.jpeg', alt: 'Karan Aujla press photo' },
    { id: 3, src: '/aujla4.jpeg', alt: 'Karan Aujla studio photo' }
];

export const samples = [
    { title: 'Hint', artist: 'Karan Aujla', time: '3:12', src: '/hint.mp3' },
    { title: 'Courtside', artist: 'Karan Aujla', time: '2:58', src: '/courtside.mp3' },
    { title: '2 AM', artist: 'Karan Aujla', time: '3:05', src: '/2am.mp3' },
    { title: 'Tauba Tauba', artist: 'Karan Aujla', time: '3:15', src: '/tauba-tauba.mp3' },
    { title: 'For a Reason', artist: 'Karan Aujla', time: '3:25', src: '/for-a-reason.mp3' }
];

// This file acts as a simple database.
// To add new images, simply add a new object to the array below.
// Fields:
// 'id' - unique number
// 'category' - must match the filters: 'weddings', 'portraits', or 'landscapes'
// 'image' - path to the image or URL
// 'title' - the text displayed when hovering

const galleryImages = [
    // Weddings
    {
        id: 1,
        category: 'weddings',
        image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
        title: 'The First Dance'
    },
    {
        id: 2,
        category: 'weddings',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
        title: 'Bridal Details'
    },
    // Portraits
    {
        id: 3,
        category: 'portraits',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
        title: 'Studio Portrait'
    },
    {
        id: 4,
        category: 'portraits',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
        title: 'Outdoor Silhouette'
    },
    // Landscapes
    {
        id: 5,
        category: 'landscapes',
        image: 'https://images.unsplash.com/photo-1506744012022-b5f7b233a7ae?q=80&w=800&auto=format&fit=crop',
        title: 'Misty Mountains'
    },
    {
        id: 6,
        category: 'landscapes',
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop',
        title: 'Golden Hour Coast'
    }
];

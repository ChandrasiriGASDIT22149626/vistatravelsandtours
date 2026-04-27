const fs = require('fs');
const https = require('https');
const path = require('path');

const dir = path.join(__dirname, 'public', 'images', 'destinations');
fs.mkdirSync(dir, { recursive: true });

const fetchImage = (url, filepath) => {
    https.get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            fetchImage(res.headers.location, filepath);
        } else {
            res.pipe(fs.createWriteStream(filepath));
        }
    });
};

const images = {
    mirissa: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop',
    sigiriya: 'https://images.unsplash.com/photo-1588614959060-4d144f28b2ba?q=80&w=800&auto=format&fit=crop',
    jaffna: 'https://images.unsplash.com/photo-1589136777351-fdc9c8cb1514?q=80&w=800&auto=format&fit=crop',
    polonnaruwa: 'https://images.unsplash.com/photo-1621379766946-b513cfd2dbdf?q=80&w=800&auto=format&fit=crop',
    yala: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=800&auto=format&fit=crop',
    colombo: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop',
    hambantota: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop',
    trincomalee: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800&auto=format&fit=crop'
};

Object.entries(images).forEach(([name, url]) => {
    fetchImage(url, path.join(dir, `${name}.jpg`));
});

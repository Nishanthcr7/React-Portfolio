const fs = require('fs');
const content = fs.readFileSync('d:/Projects/nishanth-portfolio.html', 'utf8');

const mAbout = content.match(/window\.__ABOUT_IMG__\s*=\s*['"](data:image\/[^;]+;base64,[^'"]+)['"]/);
const mProfile = content.match(/window\.__PROFILE_IMG__\s*=\s*['"](data:image\/[^;]+;base64,[^'"]+)['"]/);
const mResume = content.match(/window\.__RESUME_DATA__\s*=\s*['"](data:application\/pdf;base64,[^'"]+)['"]/);

if(!fs.existsSync('d:/Projects/React-Portfolio/public/images')){
    fs.mkdirSync('d:/Projects/React-Portfolio/public/images', {recursive:true});
}

if(mAbout){
    const d=mAbout[1].split(',')[1];
    fs.writeFileSync('d:/Projects/React-Portfolio/public/images/about.png', Buffer.from(d, 'base64'));
    console.log('Wrote about.png');
}
if(mProfile){
    const d=mProfile[1].split(',')[1];
    fs.writeFileSync('d:/Projects/React-Portfolio/public/images/profile.png', Buffer.from(d, 'base64'));
    console.log('Wrote profile.png');
}
if(mResume){
    const d=mResume[1].split(',')[1];
    fs.writeFileSync('d:/Projects/React-Portfolio/public/resume.pdf', Buffer.from(d, 'base64'));
    console.log('Wrote resume.pdf');
}

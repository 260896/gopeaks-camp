
const WP_URL = 'https://apicms.gopeaks.camp/wp-json/wp/v2';
const slug = 'training-camp-ven-bien-da-nang';

async function checkACF() {
  const url = `${WP_URL}/camp?slug=${slug}&_embed`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.length > 0) {
    console.log('ACF Fields for:', data[0].title.rendered);
    console.log(JSON.stringify(data[0].acf, null, 2));
  } else {
    console.log('No camp found for slug:', slug);
  }
}

checkACF();

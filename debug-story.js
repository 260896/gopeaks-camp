async function checkStory() {
  const slug = 'training-camp-ven-bien-phu-quoc';
  const url = `https://sub.gopeaks.coach/wp-json/wp/v2/posts?slug=${slug}&_embed`;
  console.log(`Fetching Post: ${url}`);
  const res = await fetch(url);
  const data = await res.json();
  
  if (data && data.length > 0) {
    const post = data[0];
    console.log("Post found!");
    console.log("Link field:", post.link);
    
    console.log("\nChecking Rank Math with post.link...");
    const headUrl = `https://sub.gopeaks.coach/wp-json/rankmath/v1/getHead?url=${encodeURIComponent(post.link)}`;
    const headRes = await fetch(headUrl);
    const headData = await headRes.json();
    if (headData.head) {
        console.log("Rank Math response success!");
        const titleMatch = headData.head.match(/<title>(.*?)<\/title>/i);
        console.log("Title from Rank Math:", titleMatch ? titleMatch[1] : "Not found");
    } else {
        console.log("Rank Math failed for this URL");
    }
  } else {
    console.log("Post NOT found by slug:", slug);
  }
}
checkStory();

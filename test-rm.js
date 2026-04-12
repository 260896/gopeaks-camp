async function checkRankMath() {
  const url = 'https://apicms.gopeaks.camp/wp-json/wp/v2/posts?slug=hanh-trinh-chinh-phuc-ironman-cua-mot-tan-binh';
  console.log(`Fetching ${url}`);
  const res = await fetch(url);
  const data = await res.json();
  if (data && data.length > 0) {
    const post = data[0];
    console.log(Object.keys(post));
    if (post.head) console.log("HEAD exists");
    if (post.rank_math_head) console.log("RANK_MATH_HEAD exists");
    console.log("Checking for rankmath specific fields...");
    const rmKeys = Object.keys(post).filter(key => key.toLowerCase().includes('rank'));
    console.log("Rank math keys:", rmKeys);
  } else {
    console.log("No data returned");
  }

  // Also check head route
  const headUrl = 'https://apicms.gopeaks.camp/wp-json/rankmath/v1/getHead?url=https://apicms.gopeaks.camp/stories/hanh-trinh-chinh-phuc-ironman-cua-mot-tan-binh/';
  console.log(`\nFetching ${headUrl}`);
  const headRes = await fetch(headUrl);
  try {
    const headData = await headRes.json();
    console.log("RankMath API response:", Object.keys(headData));
    console.log("Head data head:", headData.head ? "Exisits" : "Missing");
  } catch (e) {
    console.log("RankMath API failed to parse json:", await headRes.text());
  }
}
checkRankMath();

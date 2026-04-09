export async function getCamps() {
    const res = await fetch(
        'https://sub.gopeaks.coach/wp-json/wp/v2/camp?_embed',
        {
            next: { revalidate: 60 }
        }
    );

    return res.json();
}
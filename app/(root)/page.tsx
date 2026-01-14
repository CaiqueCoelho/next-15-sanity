import StartupCard, { StartupTypeCard } from "@/components/StartupCard";
import SearchForm from "../../components/SearchForm";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { auth } from "../auth";


export default async function Home({ searchParams }: { searchParams: Promise<{ query?: string }> }) {

  const query = (await searchParams).query || "";
  const params = { search: query || null }
  const { data: posts } = await sanityFetch({ query: STARTUPS_QUERY, params });

  const session = await auth();;
  console.log(session?.id)

  // const posts = [ { 
  //   _createdAt: new Date(), 
  //   views: 55,
  //   author: { _id: 1, name: 'John Doe', image: 'https://randomuser.me/api/portraits/men' },
  //   description: "This is a sample description for a startup pitch.",
  //   image: "https://lingualearn.web.app/assets/logo-B5Y6eaAe.png",
  //   category: "Robots",
  //   title: "Revolutionizing Robotics with AI", 
  // }]

  return (
    <>
    <section className="pink_container">
      <h1 className="heading">Pitch Your Startup, <br/> Connect With Entrepreneurs </h1>
      <p className="sub-heading max-w-3xl!">
        Submit ideas, Vote on Pitches, and et Noticed in Virtual Competitions
      </p>
      <SearchForm query={query}/>
    </section>

    <section className="section_container">
      <p className="text-30-semibold">
        {query ? `Search results for ${query}` : 'All Startups'}
      </p>

      <ul className="mt-7 card_grid">
        {posts?.length > 0 ? (
          posts.map((post: StartupTypeCard, index: number) => (
            <StartupCard key={post?._id} post={post}/>
          ))
        ) : (
          <p className="no-results">No startups found.</p>
        )}
      </ul>
    </section>
    <SanityLive />
    </>
  );
}

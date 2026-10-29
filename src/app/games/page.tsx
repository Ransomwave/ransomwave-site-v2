import GameCard from "@/components/game-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Games",
  description:
    "A collection of all my published Roblox games. Click on a game to play!",
  openGraph: {
    title: "My Games - Ransomwave's Games",
    url: "https://ransomwave.com/games",
    description:
      "A collection of all my published Roblox games. Click on a game to play!",
  },
};

export default function Games() {
  return (
    <>
      <h1 className="text-[100%] md:text-[1.2vw] text-center">MY GAMES</h1>
      <p className="leading-5 md:text-[.9em] text-center mx-auto">
        A collection of all my published games. Click on a game to play!
      </p>

      <h2 className="text-[100%] md:text-[1.2vw] mt-[2%] text-center">
        Ransomwave's Games
      </h2>
      <p className="leading-5 md:text-[.9em] text-center mx-auto px-[5%]">
        Games published under my development group, "Ransomwave's Games".
      </p>
      <div className="flex flex-row items-stretch flex-wrap justify-center mt-4 gap-4">
        <GameCard
          title="ABOVE"
          description="ABOVE is an upcoming story-based RPG with a very unique artstyle. Set in the ABOVE, a world that grows colder the closer you get to the truth, you must find your way back down home."
          thumbnailUrl="/images/game-assets/above-thumbnail.png"
        />
        <GameCard
          title="get a drink at 3 am"
          link="https://www.roblox.com/games/8197423034/"
          placeId="8197423034"
        />
        <GameCard
          title="The Guide of The Realm: Reimagined"
          link="https://www.roblox.com/games/105011289253000/"
          description="The Guide Of The Realm (TGOTR) is a story adventure game that has been lost media since its removal in 2018. This is a reimagining of that game."
        />
        <GameCard
          title="World RNG"
          link="https://www.roblox.com/games/17745004956/"
          description="Test your luck by rolling for unique countries with varying rarities. I made this game to test my abilities and create a scalable project."
        />
        <GameCard
          title="TTRE"
          link="https://www.roblox.com/games/3196621022/"
        />
        <GameCard
          title="COMPLEX"
          link="https://www.roblox.com/games/85925579614336"
          description="An immersive exploration, platformer & horror narrative experience made in just 3 days. My solo submission for the RDC 2025.
 "
        />
      </div>

      <h2 className="text-[100%] md:text-[1.2vw] mt-[2%] text-center">
        Other games
      </h2>
      <p className="leading-5 md:text-[.9em] text-center mx-auto px-[5%]">
        Other games I've worked on.
      </p>
      <div className="flex flex-row items-stretch flex-wrap justify-center mt-4 gap-4">
        <GameCard
          title="Toy Car Obby"
          link="https://www.roblox.com/games/78128046750142"
          description="A fun and challenging obby game where you drive a toy car through various obstacles. - I was the programmer for this game."
        />
        <GameCard
          title="100 Player Bingo"
          link="https://www.roblox.com/games/94291025019745"
          description="A 100 player bingo game where you can play with your friends or random players. I was the programmer for this game."
        />
        <GameCard
          title="Mobility Scooter Obby"
          link="https://www.roblox.com/games/75704687309291"
          description="You've been given a mobility scooter. You WILL use it to complete the obby. - I did the programming and some design for this game."
        />
        <GameCard
          title="MAD CAROUSEL"
          link="https://www.roblox.com/games/70527455113620/"
          githubUrl="https://github.com/Ransomwave/mad-carousel"
          description="The host will call out a number: be the first to gather up enough people in a room, or you're out! Features many round modifiers to keep things interesting."
        />
        <GameCard
          title="Steal a SOUL"
          link="https://www.roblox.com/games/127603676641718/"
          description='Game inspired by "Steal a Brainrot", where you collect Deltarune characters or steal them from other players.'
        />
      </div>
    </>
  );
}

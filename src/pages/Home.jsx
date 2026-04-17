import React from "react";
import Container from "../components/Container";
import { Link } from "react-router-dom";
import { FRIENDS_DATA } from "../../data";

const statusStyle = {
  "On-Track": "bg-[#1f6f5f] text-white",
  "Need Attention": "bg-[#f2b544] text-[#2f2a18]",
  Overdue: "bg-[#ef4a4a] text-white",
};

const tagStyle = {
  WORK: "bg-[#d7f6df] text-[#2e7a47]",
  FAMILY: "bg-[#f9dfe8] text-[#9d415f]",
  TRAVEL: "bg-[#ece7c9] text-[#8e7824]",
  HOBBY: "bg-[#d7f3ea] text-[#2a8a6b]",
};

const Home = () => {
  const totalFriends = FRIENDS_DATA.length;
  const onTrackCount = FRIENDS_DATA.filter(
    (friend) => friend.status === "On-Track",
  ).length;
  const needAttentionCount = FRIENDS_DATA.filter(
    (friend) => friend.status !== "On-Track",
  ).length;
  const interactionsThisMonth = FRIENDS_DATA.reduce(
    (sum, friend) => sum + friend.interactions_this_month,
    0,
  );

  return (
    <section className="bg-gray-50 py-10 text-[#273240] sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-semibold tracking-[-0.02em] sm:text-[2.8rem]">
            Friends to keep close in your life
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#60727d]">
            Your personal shelf of meaningful connections. Browse, tend, and
            nurture the relationships that matter most.
          </p>
          <button
            type="button"
            className="mt-7 rounded-md bg-[#244D3F] px-4 py-2 text-sm font-medium text-white hover:bg-[#1f3f33]"
          >
            + Add a Friend
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-md border border-[#dde4e8] bg-white px-4 py-6 text-center">
            <p className="text-3xl font-semibold text-[#244D3F]">
              {totalFriends}
            </p>
            <p className="mt-1 text-xs text-[#6f7d85]">Total Friends</p>
          </div>
          <div className="rounded-md border border-[#dde4e8] bg-white p-4 text-center">
            <p className="text-3xl font-semibold text-[#244D3F]">
              {onTrackCount}
            </p>
            <p className="mt-1 text-xs text-[#6f7d85]">On Track</p>
          </div>
          <div className="rounded-md border border-[#dde4e8] bg-white p-4 text-center">
            <p className="text-3xl font-semibold text-[#244D3F]">
              {needAttentionCount}
            </p>
            <p className="mt-1 text-xs text-[#6f7d85]">Need Attention</p>
          </div>
          <div className="rounded-md border border-[#dde4e8] bg-white p-4 text-center">
            <p className="text-3xl font-semibold text-[#244D3F]">
              {interactionsThisMonth}
            </p>
            <p className="mt-1 text-xs text-[#6f7d85]">
              Interactions This Month
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-semibold">Your Friends</h2>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {FRIENDS_DATA.map((friend) => (
              <Link
                key={friend.id}
                to={`/friend/${friend.id}`}
                className="rounded-md border border-[#dde4e8] bg-white p-4 text-center transition-transform hover:-translate-y-0.5 hover:shadow-sm"
              >
                <img
                  src={friend.picture}
                  alt={friend.name}
                  className="mx-auto h-12 w-12 rounded-full object-cover"
                />

                <h3 className="mt-2 text-[0.92rem] font-semibold text-[#24303a]">
                  {friend.name}
                </h3>

                <p className="mt-0.5 text-[0.7rem] text-[#8a98a1]">
                  {friend.email}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                  {friend.tags.map((tag) => (
                    <span
                      key={`${friend.id}-${tag}`}
                      className={`rounded-full px-2 py-0.5 text-[0.62rem] font-semibold ${
                        tagStyle[tag] ?? "bg-[#e5e7eb] text-[#4b5563]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-2">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[0.62rem] font-semibold ${
                      statusStyle[friend.status] ??
                      "bg-[#e5e7eb] text-[#4b5563]"
                    }`}
                  >
                    {friend.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Home;

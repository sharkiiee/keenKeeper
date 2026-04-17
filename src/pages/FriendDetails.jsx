import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  Archive,
  ArrowLeft,
  CalendarDays,
  Edit3,
  MessageSquareText,
  Phone,
  Trash2,
  Video,
} from "lucide-react";
import Container from "../components/Container";
import { FRIENDS_DATA } from "../../data";

const statusStyle = {
  "On-Track": "bg-[#1f6f5f] text-white",
  "Need Attention": "bg-[#f2b544] text-[#2f2a18]",
  Overdue: "bg-[#ef4a4a] text-white",
};

const cardButton =
  "flex w-full items-center justify-center gap-2 rounded-md border border-[#dce3e7] bg-white px-4 py-3 text-sm font-medium text-[#34414a] transition hover:bg-[#f7f9fa]";

const quickActionCard =
  "flex min-h-[92px] flex-col items-center justify-center rounded-md border border-[#dce3e7] bg-gray-50 px-4 py-3 text-center text-sm font-medium text-[#34414a] transition hover:bg-[#f7f9fa]";

const FriendDetails = () => {
  const { friendId } = useParams();
  const friend = FRIENDS_DATA.find((item) => String(item.id) === friendId);

  if (!friend) {
    return (
      <section className="bg-[#edf1f2] py-10 text-[#273240]">
        <Container>
          <div className="rounded-lg border border-[#dde4e8] bg-white p-8 text-center">
            <p className="text-lg font-semibold">Friend not found</p>
            <p className="mt-2 text-sm text-[#60727d]">
              The friend you clicked could not be found in the current list.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#244D3F] px-4 py-2 text-sm font-medium text-white hover:bg-[#1f3f33]"
            >
              <ArrowLeft size={16} />
              Back to Friends
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-[#edf1f2] py-10 text-[#273240] sm:py-14">
      <Container>
        <div className="mb-5 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#244D3F] no-underline hover:text-[#1f3f33]"
          >
            <ArrowLeft size={16} />
            Back to Friends
          </Link>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="space-y-3">
            <div className="rounded-md border border-[#dce3e7] bg-white p-6 text-center shadow-sm">
              <img
                src={friend.picture}
                alt={friend.name}
                className="mx-auto h-16 w-16 rounded-full object-cover"
              />

              <h1 className="mt-4 text-xl font-semibold text-[#273240]">
                {friend.name}
              </h1>

              <div className="mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold">
                <span
                  className={`rounded-full px-3 py-1 ${statusStyle[friend.status] ?? "bg-[#e5e7eb] text-[#4b5563]"}`}
                >
                  {friend.status}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {friend.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#d7f6df] px-3 py-1 text-[0.7rem] font-semibold text-[#2e7a47]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm italic text-[#51606b]">
                "Former colleague, great mentor"
              </p>
              <p className="mt-1 text-xs text-[#8a98a1]">Preferred: email</p>
            </div>

            <div className="space-y-2">
              <button type="button" className={cardButton}>
                <CalendarDays size={16} />
                Snooze 2 Weeks
              </button>
              <button type="button" className={cardButton}>
                <Archive size={16} />
                Archive
              </button>
              <button
                type="button"
                className={`${cardButton} border-red-200 text-red-500 hover:bg-red-50`}
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-md border border-[#dce3e7] bg-white p-5 text-center shadow-sm">
                <p className="text-3xl py-1 font-semibold text-[#244D3F]">
                  {friend.days_since_contact}
                </p>
                <p className="mt-1 text-xs text-[#6f7d85]">
                  Days Since Contact
                </p>
              </div>
              <div className="rounded-md border border-[#dce3e7] bg-white p-5 text-center shadow-sm">
                <p className="text-3xl py-1 font-semibold text-[#244D3F]">
                  {friend.goal}
                </p>
                <p className="mt-1 text-xs text-[#6f7d85]">Goal (Days)</p>
              </div>
              <div className="rounded-md border border-[#dce3e7] bg-white p-5 text-center shadow-sm">
                <p className="text-xl py-1 font-semibold text-[#244D3F]">
                  {friend.next_due_date}
                </p>
                <p className="mt-1 text-xs text-[#6f7d85]">Next Due</p>
              </div>
            </div>

            <div className="rounded-md border border-[#dce3e7] bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <h2 className="text-base font-semibold text-[#273240]">
                    Relationship Goal
                  </h2>
                  <p className="mt-3 text-sm text-[#60727d]">
                    Connect every{" "}
                    <span className="font-semibold text-[#273240]">
                      {friend.goal} days
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-md border border-[#dce3e7] bg-[#f7f9fa] px-3 py-1.5 text-xs font-medium text-[#5b6770]"
                >
                  <Edit3 size={14} />
                  Edit
                </button>
              </div>
            </div>

            <div className="rounded-md border border-[#dce3e7] bg-white px-5 py-7 shadow-sm">
              <h2 className="text-base font-semibold text-[#273240]">
                Quick Check-In
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <button type="button" className={quickActionCard}>
                  <Phone size={20} className="mb-2 text-[#273240]" />
                  Call
                </button>
                <button type="button" className={quickActionCard}>
                  <MessageSquareText
                    size={20}
                    className="mb-2 text-[#273240]"
                  />
                  Text
                </button>
                <button type="button" className={quickActionCard}>
                  <Video size={20} className="mb-2 text-[#273240]" />
                  Video
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FriendDetails;

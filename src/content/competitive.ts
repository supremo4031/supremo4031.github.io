export type Achievement = {
  title: string;
  result: string;
  detail: string;
  url?: string;
};

export const handle = "supremo_30";

export const achievements: Achievement[] = [
  {
    title: "Codeforces",
    result: "Expert",
    detail: "Max rating 1648",
    url: "https://codeforces.com/profile/supremo_30"
  },
  {
    title: "CodeChef",
    result: "4 Star",
    detail: "Max rating 1945, and global rank 64 of 19k+ in the September Challenge 2020",
    url: "https://www.codechef.com/users/supremo_30"
  },
  {
    title: "LeetCode",
    result: "640+ solved",
    detail: "Algorithm and data structure problems",
    url: "https://leetcode.com/u/supremo_30/"
  },
  {
    title: "HackWithInfy 2021",
    result: "Finalist",
    detail: "Placed in the top 100"
  }
];

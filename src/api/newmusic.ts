import httpInstance from "@/utils/index";

export const getNewMusicList = () => {
  return httpInstance({
    url: '/personalized/newsong'
  })
}
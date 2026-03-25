import httpInstance from "@/utils/index";


export const getPlayLists = () => {
  return httpInstance({
    url: '/personalized',
    method: 'get',
    params: {
      limit: 5
    }
  })
}
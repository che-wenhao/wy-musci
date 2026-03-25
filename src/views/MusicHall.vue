<template>
  <div class="music-hall-container">
    <div class="hall-wrapper">
      <div class="hall-inner">
        <h2 class="section-title">推荐歌单</h2>
        <ul>
          <li v-for="item in playLists" :key="item.id">
            <div class="cover-wrapper">
              <img :src="item.cover" :alt="item.title">
            </div>
            <div class="info">
              <p class="title">{{ item.title }}</p>
              <p class="desc">{{ item.desc }}</p>
            </div>
          </li>
        </ul>
      </div>
      
    </div>
    <div class="newmusic">
      <h2 class="section-title">推荐新音乐</h2>
      <div class="newmusic-inner">
        <ul>
          <li v-for="item in newMusic" :key="item.id">
            <div class="cover-newmusic">
              <img :src="item.cover" :alt="item.title">
              <div class="newmusci-info">
                <p class="title">{{ item.title }}</p>
                <p class="desc">{{ item.desc }}</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getPlayLists } from '@/api/tuijian';
import { getNewMusicList } from '@/api/newmusic';


interface PlayListItem {
  id: number;
  title: string;
  desc: string;
  cover: string;
}
interface NewMusicItem {
  id: number;
  title: string;
  cover: string;
  desc: string;
}



const playLists = ref<PlayListItem[]>([])
const fetchPlayLists = async()=>{
  try{
    const res = await getPlayLists() as any
    playLists.value = (res.result || []).map((item:any)=>({
    id: item.id,
    title: item.name,
    desc: item.copywriter,
    cover: item.picUrl,
  }))
  // console.log(playLists.value);
  }catch(err){
    console.log("获取播放列表失败",err);
  }
  
}

const newMusic = ref<NewMusicItem[]>([])
const getNewMusic = async()=>{
  try{
    const res = await getNewMusicList() as any
    newMusic.value = (res.result || []).map((item:any)=>({
      id: item.id,
      title: item.name,
      cover: item.picUrl,
      desc: item.copywriter,
    }))
  // console.log(newMusic);
  }catch(err){
    console.log("获取新音乐失败",err);
  }
}
onMounted(()=>{
  fetchPlayLists()
  getNewMusic()
})
</script>
<style scoped>
.music-hall-container{
  background-color: #f5f7fb;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.hall-wrapper{
  width: 1200px;
  /* background-color: pink; */
  margin: 0 auto;
  flex: 1;
}
.newmusic{
  width: 1200px;
  min-height: 600px;
  margin: 0 auto;
  /* background-color: pink; */
  flex: 2;
}
.section-title{
  margin: 5px 0;
  font-size: 20px;
}
.hall-inner ul{
  display: flex;
  /* flex-wrap: wrap; */
  gap: 30px;
}
.hall-inner ul li{
  width: 300px;
  background-color: #f5f7fb;
  /* border-radius: 10px; */
  /* border-radius: 10px; */
  overflow: hidden;
}
.cover-wrapper{
  overflow: hidden;
  cursor: pointer;
}
.cover-wrapper img{
  transition: transform 0.3s ease;
}
.cover-wrapper:hover img{
  transform: scale(1.1);
}
.title{
  font-size: 15px;
  margin-top: 3px;
}
.newmusic{
  width: 1200px;
  min-height: 600px;
  margin: 0 auto;
  /* background-color: pink; */
}
.newmusic-inner{
  padding: 25px;
}
.newmusic-inner ul{
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: flex-start;
}

.cover-newmusic{
  display: flex;
  width: 560px;
  align-items: center;

}
.cover-newmusic img{
  width: 130px;
  height: 130px;
}
.newmusci-info{
  margin-left: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 130px;
}
</style>
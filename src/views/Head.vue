
<template>
  <header class="top-nav">
    <div class="top-nav-inner">
      <div class="logo">
        <a href="/#">网易云音乐</a>
      </div>
      <nav class="nav-links">
        <router-link to="/musichall" class="nav-link" active-class="exact-active-link">音乐馆</router-link>
        <router-link to="/mymusic" class="nav-link" active-class="exact-active-link">我的音乐</router-link>
      </nav>
      <div class="nav-actions">
        <div class="search-box">
          <input type="text" class="search-input" placeholder="搜索歌曲/歌手/专辑" v-model="searcherkeyword" @keyup.enter = "handleSearch">
          <RouterLink to="/Login" class="login-btn">登录</RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { RouterLink, RouterView,useRouter } from 'vue-router'
import { onMounted, ref } from 'vue';
const router = useRouter();

const searcherkeyword = ref('');
const handleSearch = () => {
  console.log(searcherkeyword.value);
}
onMounted(()=>{
  if (router.currentRoute.value.path === '/') {
    router.push('/musichall');
  }
})
</script>
<style scoped>
 .top-nav { 
  display: flex;
  align-items: center;
  justify-content: center;
  height: 90px;
  background: #242424;
  color: #333;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
 }
 .top-nav-inner{
  width: 100%;
  max-width: 1200px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
 }
.logo{
  background: url(../assets/imgs/topbar.png) no-repeat 0 9999px;
  float: left;
  width: 176px;
  height: 69px;
  background-position: 0 0;
}
.logo a {
  float: left;
  width: 157px;
  height: 100%;
  padding-right: 20px;
  text-indent: -9999px;
}
.nav-links{
  display: flex;
  gap: 30px;
  margin-left: 24px;
}
.nav-link{ 
  color: #e5e5e5;
  text-decoration: none;
  font-size: 16px;
  padding: 8px 16px;
  border-radius: 18px;
  transition: all 0.2s;
}
.nav-link:hover {
  color: #fff;
  background: #c20c0c;
}
/* .nav-link.router-link-active {
  color: #fff;
  background: #c20c0c;
} */
 .exact-active-link {
  color: #fff;
  background: #c20c0c;
}
 
.nav-actions {
  display: flex;
  align-items: center;
  margin-left: auto;
}

.search-box {
  margin-right: 16px;
}
.search-input {
  width: 180px;
  height: 32px;
  padding: 0 12px;
  border-radius: 16px;
  border: none;
  outline: none;
  background: #fff;
  font-size: 13px;
}
.search-input::placeholder {
  color: #999;
}
.login-btn {
  margin-left: 5px;
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid #c20c0c;
  color: #c20c0c;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.2s;
}
.login-btn:hover {
  color: #fff;
  background: #c20c0c;
}
</style>
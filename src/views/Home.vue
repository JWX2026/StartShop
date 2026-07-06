<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/store/cartStore'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const sortBy = ref('default')

// 分页查询的当前页数
const currentPage = ref()

const displayList = computed(() => {
  const list = [...cartStore.filteredGoods]
  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'sales') {
    list.sort((a, b) => (b.sales ?? 0) - (a.sales ?? 0))
  }
  return list
})

onMounted(() => {
  if (route.query.q) {
    cartStore.setSearchKeyword(String(route.query.q))
  }
  // 挂载时向后端访问商品第一页的数据，返回前端 pinia 存到 goodsList
  cartStore.fetchProducts(1,12)
})

// 页数改变时的函数
function handlePageChange(){
  console.log("handlePageChange里面的page"+currentPage.value);
  // 页数改变时访问商品
  cartStore.fetchProducts(currentPage.value,12)
}

function handleAddToCart(product) {
  cartStore.addToCart(product)
}

function handleCategoryChange(categoryId) {
  cartStore.setActiveCategory(categoryId)
}

function handleSearch() {
  router.replace({
    path: '/',
    query: cartStore.searchKeyword ? { q: cartStore.searchKeyword } : {},
  })
}
</script>


<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">祺兴杂货铺</h1>
        <p class="hero-subtitle">精选好物，品质生活从这里开始</p>

        <div class="hero-goimg">
          <el-carousel :interval="4000" type="card" height="370px">
            <el-carousel-item v-for="item in cartStore.goimgList" :key="item.id">
               <img :src="item.imgUrl" class="carousel-img" />
            </el-carousel-item>
          </el-carousel>
        </div>
      </div>
    </section>

    <!-- banner1商品start -->
      <div class="banner1">
        <div class="banner1context">
          <div class="toolbar">
            <div class="sort-bar">
              <span class="sort-label">排序：</span>
                <select v-model="sortBy" class="sort-select">
                  <option value="default">综合</option>
                  <option value="sales">销量优先</option>
                  <option value="price-asc">价格从低到高</option>
                  <option value="price-desc">价格从高到低</option>
                </select>
              <span class="result-count">共 {{ displayList.length }} 件商品</span>
            </div>
          </div>

          <div v-if="cartStore.loading" class="loading-state">
            <div class="spinner" />
            <p>商品加载中...</p>
          </div>

          <div v-else-if="displayList.length === 0" class="empty-state">
            <div class="empty-icon">🔍</div>
            <p class="empty-text">没有找到相关商品，换个关键词试试吧</p>
            <button
              class="btn-outline"
              @click="
                cartStore.setSearchKeyword('');
                cartStore.setActiveCategory('all');
              "
            >
              清除筛选
            </button>
          </div>
          <div v-else>
            <div  class="product-grid">
              <ProductCard
                v-for="product in displayList"
                :key="product.id"
                :product="product"
                @add-to-cart="handleAddToCart(product)"
              />
              
            </div>
            <div class="page">
              <el-pagination 
                size="large"
                background
                layout="prev, pager, next"
                :total="60"
                :default-page-size="12"
                class="mt-4"
                v-model:current-page="currentPage"
                @current-change="handlePageChange"
              />
            </div>
          </div>
 
        </div>
      </div>
      <!-- banner1商品end -->
      <!-- banner2商品start -->

      <div class="banner2">
        <div class="banner2content baseset">
            <div class="title">
                <div>智能硬件</div>
                <span><a href="#">更多推荐</a></span>
            </div>
            <div class="banner2photo">
                <div class="demo1 demo"><img src="../assets/styles/images/girl.jpg" alt=""></div>
                <div class="demo2 demo">
                    <div class="item">
                        <span>免邮费</span>
                        <img src="../assets/styles/images/d1.jpg" alt="">
                        <div class="title1">路由器</div>
                        <div class="title2">四天线设计，更安全更稳定</div>
                        <div class="prise">149元</div>
                    </div>
                    <div class="item">
                        <img src="../assets/styles/images/d5.jpg" alt="">
                        <div class="title1">Yeelight床头灯</div>
                        <div class="title2">触摸式操作，给卧室1600万种颜色</div>
                        <div class="prise">249元</div>
                    </div>
                </div>
                <div class="demo3 demo">
                    <div class="item">
                        <img src="../assets/styles/images/d2.jpg" alt="">
                        <div class="title1">米家 LED 智能台灯</div>
                        <div class="title2">无可视频闪，亮度色温无级调节</div>
                        <div class="prise">169元</div>
                    </div>
                    <div class="item">
                        <img src="../assets/styles/images/d6.jpg" alt="">
                        <div class="title1">小米空气净化器2</div>
                        <div class="title2">10分钟，房间空气焕然一新</div>
                        <div class="prise">699元</div>
                    </div>
                </div>
                <div class="demo4 demo">
                    <div class="item">
                        <span>免邮费</span>
                        <img src="../assets/styles/images/d3.jpg" alt="">
                        <div class="title1">小米净水器 厨下式</div>
                        <div class="title2">RO反渗透直出纯净水，包邮包安装</div>
                        <div class="prise">1999元</div>
                    </div>
                    <div class="item">
                        <span style="background-color: red;">享9折</span>
                        <img src="../assets/styles/images/d7.jpg" alt="">
                        <div class="title1">小米智能安防套装</div>
                        <div class="title2">智能禁戒，为你的家增添一份安心</div>
                        <div class="prise">169元 <a href=""><del>188元</del></a> </div>
                    </div>
                </div>
                <div class="demo5 demo">
                    <div class="item">
                        <img src="../assets/styles/images/d4.jpg" alt="">
                        <div class="title1">小蚁智能摄像机 夜视版</div>
                        <div class="title2">能看能听能说，手机远程观看</div>
                        <div class="prise">149元</div>
                    </div>
                    <div class="item">
                        <img src="../assets/styles/images/d8.jpg" alt="">
                        <div class="title1">米家iHealth血压计</div>
                        <div class="title2">爸妈上手就会用的智能血压计</div>
                        <div class="prise">399元</div>
                    </div>
                </div>
            </div>
        </div>
      <!-- banner2区域end -->
    </div>
  </div>
</template>


<style scoped>


*body{
  background-color: white;
}
.hero {
  background: linear-gradient(135deg, #e1251b 0%, #ff6b35 100%);
  padding: 48px 16px 0px 16px;
  text-align: center;
  color: var(--color-white);
}

.hero-content {
  max-width: 1990px;
  margin: 0 auto;
}

.hero-title {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: 2px;
}

.hero-subtitle {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 28px;
}


.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
.hero-search {
  display: flex;
  max-width: 520px;
  margin: 0 auto;
  background: var(--color-white);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.hero-search-input {
  flex: 1;
  padding: 14px 20px;
  border: none;
  outline: none;
  font-size: 15px;
  color: var(--color-text);
  background: transparent;
}

.banner1{
  padding: 30px 0 30px 0;
  background-color: white;
  text-align: center;
}
.banner1 .banner1context{
  width: 1200px;
  margin: 0 auto;
  /* background-color: red; */
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
  padding: 16px 20px;
  background: var(--color-white);
  background-color: #f5f5f5;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.category-tab {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  color: var(--color-text-secondary);
  background: var(--color-bg);
  transition: all 0.2s;
}

.category-tab:hover {
  color: var(--color-primary);
}

.category-tab.active {
  background: var(--color-primary);
  color: var(--color-white);
}

.sort-bar {
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.sort-select {
  background-color: #f5f5f5;
  padding: 4px 8px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  font-size: 13px;
  outline: none;
  cursor: pointer;
}

.sort-select:focus {
  border-color: var(--color-primary);
}

.result-count {
  margin-left: 8px;
  color: var(--color-text-muted);
  font-size: 13px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 10px;
}

.page{
  color: red;
  height: 60px;
}
.page .mt-4{
  float: right;
  padding-top: 20px;
}
.loading-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* min-height: 300px; */
  height: 841px;
  color: var(--color-text-secondary);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 12px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-text {
  margin-bottom: 16px;
  font-size: 15px;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 28px;
  }

  .toolbar {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* banner2 start */
.banner2 {
    height: 800px;
    background-color: #f5f5f5;
}

.banner2 .banner2content {
    width: 1200px;
    margin: 0 auto;
    height: 800px;
    display: flex;
    flex-direction: column;
}

.banner2 .banner2content .title {
    padding-top: 30px;
}

.banner2 .banner2content .title div {
    float: left;
    font-size: 22px;
    font-family: weiruanyahei;
}

.banner2 .banner2content .title span {
    float: right;
    font-size: 16px;
}

.banner2 .banner2content .banner2photo {
    margin-top: 18px;
    display: flex;
    justify-content: space-between;
}

.banner2 .banner2content .banner2photo .demo {
    width: 235px;
    height: 615px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.banner2 .banner2content .banner2photo .demo div {
    width: 235px;
    height: 300px;
    background-color: white;
    margin: 0 auto;
    text-align: center;
    display: flex;
    flex-direction: column;
    position: relative;
}

.banner2 .banner2content .banner2photo .demo .item{
    transition:
    transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.9s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.6s ease;
}

.banner2 .banner2content .banner2photo .demo .item:hover {
    /* transform: translate(0, -10px);
    transition-duration: 0.8s;
    transition-timing-function: ease;
    box-shadow: 0 0 20px #b3b3b3; */
    transform: translate3d(0, -5px, 0);
    box-shadow:
      0 20px 40px rgba(225, 37, 27, 0.1),
      0 4px 12px rgba(0, 0, 0, 0.06);
    border-color: rgba(225, 37, 27, 0.15);
}

.item2 {
    transform: translate(0, 0px);
    transition-duration: 0.8s;
    transition-timing-function: ease;
}

.banner2 .banner2content .banner2photo .demo div span {
    width: 65px;
    height: 20px;
    background-color: #ffac13;
    line-height: 20px;
    font-size: 12px;
    color: white;
    position: absolute;
    left: 85px;
}

.banner2 .banner2content .banner2photo .demo div img {
    padding-top: 20px;
    width: 160px;
    margin: 0 auto;
}

.banner2 .banner2content .banner2photo .demo div .title1 {
    font-size: 12px;
    margin-top: 20px;
    height: 20px;
}

.banner2 .banner2content .banner2photo .demo div .title2 {
    color: #c5b0c5;
    height: 20px;
    font-size: 12px;
    margin-top: 8px;
}

.banner2 .banner2content .banner2photo .demo div .prise {
    color: #ff6670;
    font-size: 12px;
    margin-top: 18px;
    height: 20px;
}
/* banner2 end */


</style>

<template>
  <footer class="footer">
    <div class="footer-inner">
    <!-- footer1区域start -->
        <div class="footer1">
            <div class="footer1content">
                <div class="left">
                    <div class="leftcontent">
                        <div>
                            <div class="title"><a href="">帮助中心</a></div>
                            <span><a href="">账户管理</a></span>
                            <span><a href="">购物指南</a></span>
                            <span><a href="">订单操作</a></span>
                        </div>
                        <div>
                            <div class="title"><a href="">服务支持</a></div>
                            <span><a href="">账户管理</a></span>
                            <span><a href="">购物指南</a></span>
                            <span><a href="">订单操作</a></span>
                        </div>
                        <div>
                            <div class="title"><a href="">线下门店</a></div>
                            <span><a href="">售后政策</a></span>
                            <span><a href="">自助服务</a></span>
                            <span><a href="">相关下载</a></span>
                        </div>
                        <div>
                            <div class="title"><a href="">关于祺兴</a></div>
                            <span><a href="">祺兴之家</a></span>
                            <span><a href="">服务网点</a></span>
                            <span><a href="">零售网点</a></span>
                        </div>
                        <div>
                            <div class="title"><a href="">关注我们</a></div>
                            <span><a href="">了解祺兴</a></span>
                            <span><a href="">加入祺兴</a></span>
                            <span><a href="">联系我们</a></span>
                        </div>
                        <div>
                            <div class="title"><a href="">特色服务</a></div>
                            <span><a href="">新浪微博</a></span>
                            <span><a href="">祺兴部落</a></span>
                            <span><a href="">官方微信</a></span>
                        </div>
                    </div>
                </div>
                <div class="right">
                    <div class="rightcontent">
                        <div class="phone">159-2024-2006</div>
                        <div class="time">周一至周日 8:00-18:00 <br>（仅收市话费）</div>

                    </div>
                </div>

            </div>

        </div>
        <!-- footer1区域end -->
      <!-- <p>&copy; {{ year }} 智慧商城 · 精选好物，品质生活</p> -->
    </div>
        <!-- footer2区域start -->
        <div class="footer2">
            <div class="footer2content">
                <div class="footlogo"><img src="./images/logo.png" alt=""></div>
                <div class="footcontent">
                    <div class="title1">祺兴网 | QXUI | 米聊 | 多看书城 | 祺兴路由器 | 视频电话 | 祺兴后院 | 祺兴天猫店 | 祺兴淘宝直营店 | 祺兴网盟 | 问题反馈 | Select Region</div>
                    <div class="title2">@mi.com 京ICP证110507号 京ICP备10046444号 京公网安备11010802020134号 京网文[2014]0059-0009号<br>违法和不良信息举报电话：185-0130-1238，本网站所列数据，除特殊说明，所有数据均出自我司实验室测试
                    </div>
                </div>
            </div>
        </div>
        <!-- footer2区域end -->
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: auto;
  background: var(--color-white);
  border-top: 1px solid var(--color-border);
}

/* .footer-inner {
  width: 1200px;
  margin: 0 auto;
  padding: 20px 16px;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 13px;
} */

/* footer1区域start */
.footer1 {
    /* background-color: white; */
    background-color: #e1251b;
    height: 210px;
}

.footer1 .footer1content {
    margin: 0 auto;
    width: 1200px;
    height: 210px;
    display: flex;
}

.footer1 .footer1content .left {
    width: 975px;
    height: 210px;
}

.footer1 .footer1content .left .leftcontent {
    margin-top: 60px;
    height: 112px;
    width: 975px;
    display: flex;
    flex-direction: row;
    border-right: 1px solid #ececec;
}

.footer1 .footer1content .left .leftcontent div {
    width: 160px;
    height: 112px;
    display: flex;
    flex-direction: column;
}

.footer1 .footer1content .left .leftcontent div .title {
    text-align: left;
    font-size: 16px;
    height: 12px;
    margin-bottom: 23px;
    color: white;
}

.footer1 .footer1content .left .leftcontent div span {
    color: white;
    text-align: left;
    font-size: 12px;
    height: 30px;
}

.footer1 .footer1content .right {
    width: 250px;
    height: 210px;
}

.footer1 .footer1content .right .rightcontent {
    margin-top: 60px;
    height: 112px;
    width: 250px;
}

.footer1 .footer1content .right .rightcontent .phone {
    text-align: center;
    font-size: 24px;
    color: white;
}

.footer1 .footer1content .right .rightcontent .time {
    color: white;
    font-size: 14px;
    text-align: center;
}


/* footer1区域end */


/* footer2区域start */

.footer2 {
    height: 160px;
    background-color: white;
    /* background-color: #f5f5f5; */
}

.footer2 .footer2content {
    margin: 0 auto;
    width: 1200px;
    height: 55px;
    padding-top: 52.5px;
    display: flex;
}

.footer2 .footer2content .footcontent {
    display: flex;
    flex-direction: column;
    margin-left: 10px;
}

.footer2 .footer2content .footcontent .title1 {
    font-size: 12px;
}

.footer2 .footer2content .footcontent .title2 {
    font-size: 12px;
    color: #92a4ac;
}


/* footer2区域end */
</style>

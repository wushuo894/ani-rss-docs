<script setup>
import CustomEpisodePlayground from './components/rss/CustomEpisodePlayground.vue'
</script>

# 自定义集数匹配规则

当默认规则无法准确识别番剧集数时，可通过正则表达式手动提取，并支持指定捕获组索引（区分年份、分辨率等干扰数字）。

<CustomEpisodePlayground />

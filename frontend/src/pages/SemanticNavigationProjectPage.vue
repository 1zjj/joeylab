<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { mediaPath } from '@/utils/mediaPath'

const mainImage = mediaPath('media/images/research/semantic-navigation-main.jpg')
const mapImage = mediaPath('media/images/research/semantic-navigation-map.jpg')
const videoPoster = mediaPath('media/images/research/semantic-navigation-video-poster.jpg')
const desktopVideo = mediaPath('media/videos/research/semantic-navigation-project-demo.mp4')
const mobileVideo = mediaPath('media/videos/research/semantic-navigation-project-demo-mobile.mp4')

const isMobile = ref(false)
const videoRef = ref<HTMLVideoElement | null>(null)

function detectMobile() {
  isMobile.value =
    window.innerWidth <= 768 ||
    window.matchMedia('(hover: none), (pointer: coarse)').matches
}

const selectedVideo = computed(() =>
  isMobile.value ? mobileVideo : desktopVideo,
)

async function tryPlayVideo() {
  await nextTick()

  const video = videoRef.value
  if (!video) return

  video.muted = true
  video.defaultMuted = true
  video.playsInline = true

  try {
    await video.play()
  } catch {
    // Autoplay may be blocked; controls remain available if added later.
  }
}

function enforceMute() {
  const video = videoRef.value
  if (!video) return

  video.muted = true
  video.volume = 0
}

function onResize() {
  detectMobile()
}

onMounted(() => {
  detectMobile()
  window.addEventListener('resize', onResize)
  void tryPlayVideo()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
})

watch(isMobile, () => {
  void tryPlayVideo()
})
</script>

<template>
  <article class="kuka-project-page">
    <RouterLink class="kuka-project-back" to="/">
      ← Back to Selected Research
    </RouterLink>

    <header class="kuka-project-header">
      <h1 class="kuka-project-title">
        Semantic Navigation for Infrastructure Robots
      </h1>
      <p class="kuka-project-eyebrow">TRACER-NAV</p>
      <p class="kuka-project-subtitle">
        TRAversability via Conflict-aware Cross-modal Estimation and Reasoning
      </p>
      <p class="kuka-project-tagline">
        <em>From geometric occupancy to context-aware traversability reasoning.</em>
      </p>
    </header>

    <section class="kuka-project-intro-cn" lang="zh-CN">
      <p>
        本项目面向建筑室内与半结构化环境中的移动机器人导航，研究如何融合激光雷达的几何观测与视觉模型的环境语义，识别不同感知模态之间与机器人实际通行需求相关的冲突，并据此形成更加准确的环境可通行性表示。
      </p>
      <p>
        传统移动机器人通常依据激光雷达和占据地图，将环境划分为自由空间与障碍物，并在此基础上完成定位和路径规划。这类方法能够稳定描述环境的几何结构，但几何占据状态并不总是等同于实际可通行性。在真实建筑环境中，柔性帘幕等结构可能被激光雷达识别为障碍物，却允许机器人通过；玻璃、地面线缆和孔洞等风险目标可能难以通过几何信息稳定感知；警戒带、禁行标志和临时管制区域所表达的通行约束，也往往无法直接反映在占据地图中。
      </p>
      <p>
        TRACER-NAV 将这类问题表述为跨模态观测与导航需求之间的冲突：当几何观测、视觉语义和环境规则对同一区域给出不一致的通行判断时，系统利用视觉推理、目标定位和空间映射，对局部地图中的可通行状态进行重新估计。系统并不替代现有定位、建图与路径规划模块，而是在传统导航框架中增加一层面向可通行性的跨模态推理机制，使机器人能够根据环境上下文对地图进行有针对性的修正，并生成更加符合实际场景约束的导航决策。
      </p>
    </section>

    <figure class="kuka-project-figure">
      <img
        :src="mainImage"
        alt="TRACER-NAV prototype in a built-environment navigation scene"
        class="kuka-project-hero"
        loading="eager"
        decoding="async"
        fetchpriority="high"
      />
      <figcaption class="kuka-project-caption">
        TRACER-NAV prototype in a built-environment navigation scene.
      </figcaption>
    </figure>

    <div class="kuka-project-supporting-media">
      <figure class="kuka-project-media-card">
        <div class="kuka-project-media-visual">
          <img
            :src="mapImage"
            alt="LiDAR-centered spatial representation and local traversability reasoning"
            class="kuka-project-media-fill"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption class="kuka-project-caption">
          LiDAR-centered spatial representation and local traversability reasoning.
        </figcaption>
      </figure>

      <figure class="kuka-project-media-card">
        <div class="kuka-project-media-visual">
          <video
            ref="videoRef"
            class="kuka-project-media-fill"
            :src="selectedVideo"
            :poster="videoPoster"
            autoplay
            muted
            playsinline
            loop
            preload="metadata"
            @canplay="tryPlayVideo"
            @loadedmetadata="tryPlayVideo"
            @volumechange="enforceMute"
          />
        </div>
        <figcaption class="kuka-project-caption">
          Mobile robot semantic navigation demonstration.
        </figcaption>
      </figure>
    </div>

    <section class="kuka-project-part">
      <h2 class="kuka-project-part-title">
        When occupancy is not traversability
      </h2>

      <p>
        Our mobile robot operates within a conventional map-based navigation framework. LiDAR provides geometric observations of the environment, while the navigation stack estimates the robot pose, constructs an occupancy representation, and plans a path toward the assigned destination.
      </p>

      <p>
        This framework is effective when geometric occupancy provides a reliable description of where the robot can and cannot move. In built environments, however, occupancy and traversability are not always equivalent. A compliant curtain may generate strong LiDAR returns while remaining physically traversable. Glass surfaces, floor cables, or openings may present substantial navigation risks without being represented reliably in the geometric map. Warning tape, temporary signs, and restricted areas may further impose spatial constraints that cannot be inferred from geometry alone.
      </p>

      <p>
        The central problem is therefore not simply that the robot lacks semantic information. It is that different sensing modalities may provide incomplete or conflicting evidence about the navigability of the same space.
      </p>

      <p>
        TRACER-NAV addresses this problem through conflict-aware cross-modal estimation and reasoning:
      </p>

      <ul class="kuka-project-bullets">
        <li>
          <strong>Navigation-relevant cross-modal perception.</strong> The system selectively identifies objects and environmental cues that may alter the robot's traversability assessment, rather than attempting to describe every visible element in the scene.
        </li>
        <li>
          <strong>Conflict-aware interpretation.</strong> Geometric observations are compared with visual-semantic evidence to identify cases in which occupied space may remain traversable, geometrically free space may contain latent hazards, or environmental rules may impose additional motion constraints.
        </li>
        <li>
          <strong>Spatial traversability estimation.</strong> Visual detections are projected into the robot's surrounding environment and associated with corresponding map regions, allowing semantic evidence to modify a spatial representation rather than remaining as image-level annotations.
        </li>
        <li>
          <strong>Map-level reasoning and correction.</strong> According to the estimated conflict type and spatial extent, the system can remove falsely occupied regions, introduce previously unobserved hazards, or extend local semantic constraints into nearby restricted areas.
        </li>
        <li>
          <strong>Integration with conventional navigation.</strong> The resulting traversability representation is incorporated into the existing map-based navigation stack, enabling conventional planners to respond to environmental context without relying on an end-to-end learned controller.
        </li>
      </ul>

      <p>
        The current prototype integrates visual reasoning, open-vocabulary target localization, cross-modal spatial association, traversability map construction, and mobile robot navigation within a unified experimental platform. Ongoing work focuses on improving temporal stability, resolving uncertain or contradictory observations, and evaluating whether conflict-aware map correction can produce safer and more reliable navigation decisions under real operating conditions.
      </p>
    </section>
  </article>
</template>

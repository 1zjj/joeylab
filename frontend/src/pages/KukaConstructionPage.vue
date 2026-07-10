<script setup lang="ts">
import { RouterLink } from 'vue-router'
import LazyProjectVideo from '@/components/project/LazyProjectVideo.vue'
import { mediaPath } from '@/utils/mediaPath'

const heroImage = mediaPath('media/projects/kuka-construction/hero-building-scale.webp')
const operationGallery = mediaPath('media/projects/kuka-construction/operation-gallery.webp')

const planningPoster = mediaPath(
  'media/projects/kuka-construction/videos/demo-planning-poster.webp',
)
const planningVideo = mediaPath(
  'media/projects/kuka-construction/videos/demo-planning-720.mp4',
)

const realMachinePoster = mediaPath(
  'media/projects/kuka-construction/videos/demo-real-machine-poster.webp',
)
const realMachineVideo = mediaPath(
  'media/projects/kuka-construction/videos/demo-real-machine-720.mp4',
)
</script>

<template>
  <article class="kuka-project-page">
    <RouterLink class="kuka-project-back" to="/">
      ← Back to Selected Research
    </RouterLink>

    <header class="kuka-project-header">
      <h1 class="kuka-project-title">
        Embodied Intelligence at Building Scale
      </h1>
      <p class="kuka-project-subtitle">
        <em>Turning building-scale machines into robots that perceive, plan, and communicate.</em>
      </p>
    </header>

    <section class="kuka-project-intro-cn" lang="zh-CN">
      <p>
        东南大学依托智慧建造与运维学科优势，在溧阳基础设施安全与智慧技术创新中心建成<strong>全国首个智能造楼机试验平台</strong>，作为智能建造装备与建筑机器人的研发与中试平台。本研究项目在此平台上展开，主要围绕以下两个阶段：
      </p>
      <ol class="kuka-project-intro-list">
        <li>
          <strong>自动化：</strong>建造现场非标准、非结构化、动态多变，机器人必须自适应而非复播预设路径，目前我们打通了自主定位、多臂协同规划与真机执行的完整闭环。
        </li>
        <li>
          <strong>智能化：</strong>接入大模型，让大尺度的工程器械装备能感知、推理，并以自然语言与工程师协作。
        </li>
      </ol>
    </section>

    <img
      :src="heroImage"
      alt="Embodied Intelligence at Building Scale"
      class="kuka-project-hero"
      loading="eager"
      decoding="async"
      fetchpriority="high"
    />

    <section class="kuka-project-part">
      <h2 class="kuka-project-part-title">
        Part I — A robot the size of a building
      </h2>

      <p>
        At our Liyang research center stands <strong>China's first intelligent building-machine test platform</strong>: a steel gantry spanning a building-sized workspace, carrying KUKA industrial arms on traveling carriages. Conventional platforms of this kind lift material with hoists and cranes, operated by hand. This one is becoming a robot.
      </p>

      <p>
        The obstacle is not hardware — it is that construction is nothing like a factory. On a factory floor the world is fixed and calibrated, so motions can be programmed offline, point by point. On a construction site, <strong>every building is one of a kind</strong>: the geometry changes floor by floor, materials and people move unpredictably, and the machine itself — under shifting loads, traveling carriages, and accumulated tolerances — cannot fully trust its own position. A building-scale robot must adapt, not replay.
      </p>

      <p>
        Phase one is <strong>autonomy</strong>, and the core loop already runs on the real machine:
      </p>

      <ul class="kuka-project-bullets">
        <li>
          <strong>Self-localization.</strong> The platform continuously re-registers itself against the 3D-scanned scene through a multi-point calibration scheme — its belief about "where am I" is anchored to the site, not to encoders alone.
        </li>
        <li>
          <strong>Coordinated multi-arm planning.</strong> Arms and traveling carriages are planned jointly as one kinematic system, reaching coordinated, collision-free motions that decoupled "move the carriage, then move the arm" pipelines cannot.
        </li>
        <li>
          <strong>One nervous system.</strong> Industrial equipment speaks many languages — REST and Modbus TCP for devices, EKI (TCP/XML) for the arms, vendor SDKs for cameras. All of it now runs under ROS 2 on a single synchronized clock, so perception, planning, and execution share one world.
        </li>
      </ul>

      <p>
        Plenty remains open — richer localization strategies, and planner scalability as multiple arms share a single carriage — which is exactly where new students come in.
      </p>
    </section>

    <div class="kuka-project-videos">
      <LazyProjectVideo
        title="Coordinated planning demo"
        :poster="planningPoster"
        :src="planningVideo"
      />
      <LazyProjectVideo
        title="Real machine execution"
        :poster="realMachinePoster"
        :src="realMachineVideo"
      />
    </div>

    <section class="kuka-project-part">
      <h2 class="kuka-project-part-title">
        Part II — From automation to embodied intelligence
      </h2>

      <p>
        The real subject of this project is <strong>embodied AI</strong>: machines that don't just move precisely, but perceive, reason, and communicate. Automation was phase one; intelligence is the point.
      </p>

      <p>
        The platform already has the senses — Livox LiDAR and depth cameras across the workspace. The next step connects it to foundation models, so the machine can reason about scenes, tasks, and anomalies the way a person would. And it already has the hands. The same gantry swaps end effectors to grip, drill, weld, and glaze.
      </p>
    </section>

    <div class="kuka-project-embodied">
      <img
        :src="operationGallery"
        alt="Robotic end-effector operations gallery"
        class="kuka-project-gallery"
        loading="lazy"
        decoding="async"
      />

      <div class="kuka-project-embodied-text">
        <p>
          But every new end-effector, today, costs days of expert programming — and that does not scale. <strong>Natural language is how it scales</strong>: the goal is that an engineer simply says what needs to be done, and the machine plans the rest.
        </p>
        <p>
          Making hundred-ton equipment conversational is one of the most exciting open problems in embodied AI, <strong>at a scale where it has barely been tried.</strong>
        </p>
      </div>
    </div>

    <hr class="kuka-project-divider" />

    <section class="kuka-project-footer">
      <p class="kuka-project-join">
        <strong>Join us.</strong> We are recruiting PhD and master's students at the intersection of robotics, 3D perception, and embodied AI — students who want their algorithms to move tons of steel, not just pixels. We also welcome industry partners interested in piloting these capabilities. Reach out: zhengyi.chen[at]seu.edu.cn, zychenjoey95[at]gmail.com.
      </p>

      <blockquote class="kuka-project-copyright">
        <p>
          <strong>Copyright &amp; Usage.</strong> All images, videos, and text on this page are original works of Zhengyi Chen's Lab at Southeast University, ©2026 Zhengyi Chen. They may not be reproduced, redistributed, or used in any publication, presentation, or commercial material without prior written permission.
        </p>
      </blockquote>
    </section>
  </article>
</template>

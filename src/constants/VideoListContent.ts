import { VideoItem } from "../types/VideoItem";

export const videos: VideoItem[] = [
  {
    guid: "elephants",
    title: "Elephants Dream",
    subtitle: "Free HLS video",
    imageUrl:
      "https://s3.amazonaws.com/vizbee/images/demoapp/elephants_dream.jpg",
    isLive: false,
    streamUrl:
      "https://d2zihajmogu5jn.cloudfront.net/elephantsdream/hls/ed_hd.m3u8",
  },
  {
    guid: "tears",
    title: "Tears of Steel",
    subtitle:
      "Thousands of years ago, five African tribes war over a meteorite containing the metal vibranium. One warrior ingests a heart-shaped herb affected by the metal and gains superhuman abilities, becoming the first Black Panther.",
    imageUrl:
      "https://s3.amazonaws.com/vizbee/images/demoapp/20732e42e9cec9dcf99dc305cb6615e3.jpg",
    isLive: false,
    streamUrl:
      "https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8",
  },
  {
    guid: "akamai-live-stream",
    title: "Akamai Live Stream",
    subtitle: "Live stream subtitle",
    imageUrl:
      "https://chiefit.me/wp-content/uploads/2018/04/Akamai-Logo835x396.jpg",
    isLive: true,
    streamUrl:
      "https://ireplay.tv/test/blender.m3u8",
  },
  {
    guid: "sintel",
    title: "Sintel",
    subtitle: "",
    imageUrl: "https://s3.amazonaws.com/vizbee/images/demoapp/sintel.jpg",
    isLive: false,
    streamUrl:
      "https://www.peach.themazzone.com/durian/movies/sintel-1280-surround.mp4",
  },
];

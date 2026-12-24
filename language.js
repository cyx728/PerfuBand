// Each key is the corresponding English text in the page or interface.
const translations = {
  "Downloads": "下载中心",
  "All manuals and firmware →": "全部手册与固件 →",
  "Monitor": "实时监测",
  "Open the live Bluetooth monitor →": "打开蓝牙实时监测 →",
  "PerfuBand — Live monitor": "PerfuBand — 实时监测",
  "Connect a PerfuBand reader over Bluetooth and download your session data.": "通过蓝牙连接 PerfuBand 读出器，查看并下载本次和以往的数据。",
  "Simulation · All readings are generated": "模拟设备 · 所有读数均为模拟数据",
  "Live monitor": "实时监测",
  "Connect your reader to see pressure and voltage at each of the eight points.": "连接读出器，实时查看八个测点的压力和电压。",
  "Connect via Bluetooth": "通过蓝牙连接",
  "No reader available?": "手边没有读出器？",
  "Try a simulated device →": "试用模拟设备 →",
  "Disconnect": "断开连接",
  "Plug in the strip and press its last point.": "请插好传感带，按压最远端的测点。",
  "View curve": "查看曲线",
  "Recorded values": "往期曲线",
  "Chart mode": "曲线显示模式",
  "Single": "单通道",
  "Multi": "多通道",
  "All channels over the last 30 seconds": "最近 30 秒的各通道读数",
  "Sample time": "采样时间",
  "Unit": "单位",
  "Point": "测点",
  "Selected point over the last 30 seconds": "所选测点最近 30 秒的读数",
  "Now": "现在",
  "Sensor points": "传感器测点",
  "Full-scale tones": "满量程提示音",
  "Preview tones from point 01 to 08": "按 01 至 08 号测点顺序试听",
  "Preview": "试听",
  "Audio unavailable. Turn tones on to retry.": "当前无法播放声音，请重新开启提示音。",
  "active": "活跃",
  "Pressure is estimated. Press the last pad to enable the range. To rescan, release the pads, hold both buttons for 3 seconds, then press the last pad after two blue flashes.": "压力为估算值。按压最远测点可启用从 01 到该测点的全部通道。要重新识别，先松开测点，双键同按 3 秒，蓝灯闪两次后再按最远测点。",
  "Session history": "历史记录",
  "Download all (.zip)": "全部下载 (.zip)",
  "The reader saves one average per minute for about 28 days. Bluetooth syncs this log to this browser. Live sessions are stored separately.": "读出器每分钟保存一条均值，循环保留约 28 天。蓝牙连接后自动同步到当前浏览器。实时记录按连接场次单独保存。",
  "No recordings yet.": "暂无记录。",
  "Storage unavailable. Download before leaving this page.": "当前浏览器无法保存记录，请在离开页面前下载。",
  "Bluetooth is unavailable here. Open the HTTPS site in a compatible browser such as Chrome on Android or desktop.": "当前环境无法使用网页蓝牙。请用安卓手机或电脑上的 Chrome 等兼容浏览器打开 HTTPS 官网。",
  "Reader disconnected. Reconnect or try a simulated device.": "读出器已断开。请重新连接或试用模拟设备。",
  "No valid reader connected. Check Bluetooth and choose a nearby PerfuBand reader.": "未连接到有效读出器。请确认蓝牙已开启，并选择附近的 PerfuBand 设备。",
  "Simulated device": "模拟设备",
  "Choose your PerfuBand reader in the Bluetooth window.": "请在蓝牙窗口中选择 PerfuBand 读出器。",
  "Connecting…": "正在连接…",
  "Export failed. Try downloading one session at a time.": "导出失败，请尝试逐条下载记录。",
  "Delete": "删除",
  "Could not delete this recording.": "无法删除本次记录。",
  "PerfuBand — Cut-to-fit pressure monitoring": "PerfuBand — 可裁切的柔性压力监测带",
  "Skip to content": "跳到正文",
  Overview: "概览",
  Design: "产品设计",
  "How to Use": "使用方式",
  Technology: "技术原理",
  Business: "商业分析",
  Team: "团队",
  Video: "视频",
  "Gallery": "图库",
  "PerfuBand — Gallery": "PerfuBand — 图库",
  "PerfuBand prototype photos, behind-the-scenes shots, design renders and OLED display checks.": "PerfuBand 原型实拍、拍摄花絮、设计渲染图和 OLED 屏幕验收图。",
  "Reader mounted between the straps of an ankle-foot brace": "读出器安装在踝足支具的两条绑带之间",
  "The four team members in the workshop": "四名团队成员在工作室的合影",
  "Recording the PerfuBand product introduction": "录制 PerfuBand 产品介绍视频",
  "Camera, teleprompter and reflector on set": "拍摄现场的相机、提词器和反光板",
  "The team between takes": "拍摄间隙的团队成员",
  "A team member sketching on the digital whiteboard": "队员在电子白板上画草图",
  "Images are for reference only. The actual product may differ.": "图示可能与实际产品有所不同，请以实物为准。",
  "Display checks": "屏幕验收",
  "Gloss reader with illuminated OLED and numbered buttons": "Gloss 读出器、点亮的 OLED 与两个编号按键",
  "OLED display checks in landscape and portrait orientations": "OLED 横屏与竖屏界面对照",
  "Inside the reader and its OLED cover": "读出器内部与装有 OLED 的上盖",
  "Reader with eight numbered sensors on a curved strip": "读出器与拱形条带上的八枚编号传感器",
  "Landscape OLED examples showing connection, pressure bars and a trace": "OLED 横屏示例，显示连接提示、压力条形图和曲线",
  "Front view of the reader with its status light and connector markings": "读出器正面的状态灯与接口标记",
  "Portrait OLED examples showing sensor readings, Wi-Fi and Bluetooth": "OLED 竖屏示例，显示测点读数、Wi-Fi 和蓝牙信息",
  "Sensing pad 01 with its short leads and silver electrodes": "01 号测点的短引脚和银色电极",
  "OLED preview of the sensor connection prompt": "OLED 连接传感带提示预览",
  "Underside of the strip showing the adhesive and wire routing": "传感条背面的背胶与走线",
  "Line drawing of the reader, buttons and USB-C port": "读出器、按键和 USB-C 接口示意图",
  "OLED preview of the eight channel voltage bars": "OLED 八通道电压条形图预览",
  "The controller board, switches and ten-pin socket inside the reader": "读出器内的主控板、按键和十针插座",
  "OLED preview of the voltage trace for a single channel": "OLED 单通道电压曲线预览",
  "Back of the OLED module with its four mounting screws": "OLED 模组背面与四颗固定螺丝",
  "Filter images": "筛选图片",
  "All": "全部",
  "Photos": "实拍",
  "Renders": "渲染图",
  "Previous image": "上一张",
  "Next image": "下一张",
  "Browse render frames": "逐帧查看渲染图",
  "Exploded view of the reader and a pressure sensor": "读出器与压力传感器的分解图",
  "Prototype with its display wired to the open case": "显示屏与读出器原型的接线",
  "The reader and eight sensing pads": "读出器与八个压力测点",
  "Two sensing pads connected to a working display": "两个压力测点连接到已点亮的读出器",
  "Numbered contacts on the flexible strip": "柔性传感带上的测点编号",
  "Inside the 3D-printed enclosure": "3D 打印外壳的内侧",
  "The flexible strip viewed from the reader end": "从读出器一端看柔性传感带",
  "First circuit assembly in a clear case": "透明外壳内的早期电路",
  "Reader buttons, display and connector": "读出器的按键、显示屏和接口",
  "Round pressure sensors before wiring": "接线前的圆形压力传感器",
  "Side view of the curved strip": "弯曲传感带的侧面",
  "Preparing the circuit board and wires": "准备电路板与导线",
  "Layers of a single sensing pad": "单个压力测点的分层结构",
  "Display board and hand-soldered connections": "显示屏电路板与手工焊接的线路",
  "Reader and strip in profile": "读出器与传感带的整体轮廓",
  "Early prototype showing its startup screen": "早期原型机的启动画面",
  "Close-up of the OLED startup logo": "OLED 屏幕上的开机标志",
  "Fitting the buttons and circuit board": "安装按键与电路板",
  "Sensing pads along the inside of a brace": "沿支具内侧排列的压力测点",
  "Soldering leads to the strip connector": "在传感带接口上焊接导线",
  "Traces running between four sensing pads": "四个压力测点之间的走线",
  "Indicator light on the open prototype": "原型机外壳内点亮的指示灯",
  "Reader with blue and black buttons": "配有蓝色和黑色按键的读出器",
  "Three button modules on the cutting mat": "切割垫上的三个按键模块",
  "Eight sensing pads on the curved film": "弧形薄膜上的八个测点",
  "Circuit boards and components on the workbench": "工作台上的电路板与元件",
  "Removing the lid of the reader": "读出器上盖与内部电路",
  "Outer surfaces of the printed case and lid": "打印外壳与上盖的外表面",
  "Ankle-foot brace viewed from above": "踝足矫形器俯视图",
  "Clear prototype case with a single pressure sensor": "连接单个压力传感器的透明原型机",
  "Curved sensor array for a brace": "适配支具曲面的传感带",
  "Side view of the stacked boards": "叠放电路板的侧面",
  "Flexible film around the third sensing pad": "第三个测点周围的柔性薄膜",
  "Back of the two wired pressure sensors": "两个已接线压力传感器的背面",
  "Full length of the eight-point strip laid flat": "八点传感带平铺全貌",
  "Heating plate on the workbench": "工作台上的加热台",
  "Inside the transparent prototype": "透明原型机内部结构",
  "Spacing between sensing pads four to seven": "第四至第七个压力测点的间距",
  "Side profile of the yellow switch": "黄色按键的侧面",
  "Wiring beneath the hinged display": "翻起显示屏后露出的接线",
  "Close-up of connector wiring in the case": "外壳内接口接线特写",
  "Display on the USB-powered prototype": "连接 USB 电源的原型机屏幕",
  "See the video": "查看视频",
  "Explore the gallery": "浏览图库",
  "Open live monitor": "打开实时监测",
  "Visit downloads": "前往下载中心",
  "PerfuBand — Video": "PerfuBand — 视频",
  "PerfuBand in action.": "PerfuBand 演示视频",
  "A video introduction to PerfuBand and its eight sensing pads.": "通过视频了解 PerfuBand 和八个压力测点。",
  "Product animation · 10.5 s": "产品动画 · 10.5 秒",
  "Watch on Bilibili ↗": "前往哔哩哔哩观看 ↗",
  Contact: "联系我们",
  "Contact us": "联系我们",
  "PerfuBand 3D model": "PerfuBand 3D 整机模型",
  "Reset view": "重置视角",
  "Copy email address": "复制邮箱地址",
  "Email address copied": "邮箱地址已复制",
  "Email address selected. Copy it manually.": "已选中邮箱地址，请手动复制。",
  "Beyond the Brace. Beneath the Pain.": "透过支具，看见疼痛背后的压力。",
  "Take a closer look": "近看 PerfuBand",
  "The highlights.": "产品亮点",
  "Eight points.": "八个测点。",
  "One flexible strip.": "一条柔性传感带。",
  "Each sensor has its own signal path. A fitter could compare a sore spot with the points on either side.":
    "每个传感器都有独立的信号线，方便适配师比较疼痛部位与两侧测点的压力。",
  "Learn more": "进一步了解",
  "A length that": "沿标线裁切，",
  "fits the curve.": "贴合不同曲面。",
  "Trim only at a marked gap. The design keeps the points closest to the reader connected. Cut-edge reliability still needs testing.":
    "裁切线位于测点之间。按设计，靠近读出器的测点会保持连接。切口的可靠性仍需验证。",
  "A reader": "读出器，",
  "you can reuse.": "可以重复使用。",
  "The reader detaches from the strip. The proposed ESP32-S3 SuperMini would collect the signals and send them over Bluetooth Low Energy.":
    "读出器可与传感带分离。方案拟采用 ESP32-S3 SuperMini 采集信号，并通过低功耗蓝牙传输数据。",
  "Same spot.": "同一个位置，",
  "Second look.": "再看一次。",
  "After a pad adjustment, the same numbered points could help the wearer and fitter discuss where pressure shifted.":
    "调整衬垫后，佩戴者和适配师可以对照原来的测点编号，讨论压力转移到了哪里。",
  "“It hurts": "“疼在",
  "here.": "这里。",
  "A wearer can point to a sore patch of skin. Finding that same spot inside an ankle-foot brace is harder.":
    "佩戴者可以指出皮肤上哪里疼。要在踝足支具内壁找到对应的位置，却没那么容易。",
  "Give that spot": "给这个位置",
  "a number.": "一个编号。",
  "PerfuBand is a flexible strip designed to measure contact pressure at up to eight points inside an ankle-foot brace. Each number gives the wearer and fitter a shared reference.":
    "PerfuBand 是一条柔性传感带，设计用于测量踝足支具内最多八处的接触压力。借助编号，佩戴者和适配师就能确认彼此说的是同一个位置。",
  "See how it fits": "了解适配过程",
  "What changed": "调整之后，",
  "after the adjustment?": "哪里变了？",
  "Compare the same points before and after a fitting. See where pressure shifted as the wearer moved.":
    "对照适配前后相同测点的读数，观察佩戴者活动时压力如何转移。",
  "Explore the technology": "探索技术原理",
  "Explore the design": "探索产品设计",
  References: "参考资料",
  "PerfuBand is a student design concept. Images include prototype photos and 3D renders. Clinical performance has yet to be evaluated.":
    "PerfuBand 是学生团队的概念设计，图片包括原型实拍和三维渲染图。临床表现尚未评估。",
  "Conrad Challenge · Health & Nutrition": "康莱德挑战赛 · 健康与营养",
  Main: "主导航",
  Navigation: "导航菜单",
  "A flexible eight-point strip curves to the right of the black PerfuBand reader":
    "八点传感带从黑色 PerfuBand 读出器右侧呈波浪形展开",
  "Previous highlight": "上一个亮点",
  "Next highlight": "下一个亮点",
  Highlights: "产品亮点",
  "Numbered sensors with interlocking electrodes and colour-coded wires": "带有叉指电极和分色导线的编号测点",
  "More about Eight points. One flexible strip.": "了解八点柔性传感带",
  "A cut guide between sensors 05 and 06 on the clear strip": "透明传感带上 05 与 06 号测点之间的裁切线",
  "More about A length that fits the curve.": "了解传感带如何贴合不同曲面",
  "The black reader with an OLED screen and two buttons":
    "黑色读出器配有 OLED 屏幕和两枚按键",
  "More about A reader you can reuse.": "了解可重复使用的读出器",
  "The strip fits against the inside of a curved white brace": "传感带沿白色弧形支具内壁贴合",
  "More about Same spot. Second look.": "了解如何复查同一位置",
  "Enlarge the strip fits against the inside of a curved white brace": "放大查看传感带与弧形支具的贴合方式",
  "Colour-coded wires run beneath the numbered sensors on the clear strip":
    "分色导线从透明传感带的编号测点下方穿过",
  "Back to top": "回到顶部",
  Close: "关闭",
  "PerfuBand is a flexible pressure sensor strip for ankle-foot braces.":
    "PerfuBand 是为踝足支具设计的柔性压力传感带。",
  "PerfuBand — Design": "PerfuBand — 产品设计",
  "Flexible by design.": "顺着曲面，灵活贴合。",
  "Eight sensors follow the curve of a brace. A single reader collects their signals.":
    "八个测点沿支具内壁排列，由一个读出器采集信号。",
  "Reusable reader.": "可重复使用的读出器。",
  "A separate case keeps rigid components away from high-pressure areas.":
    "硬质元件收纳在独立外壳内，便于避开受压区域。",
  "Cut marks.": "裁切标线。",
  "Shorten the far end at a marked gap to keep the points nearest the reader.":
    "沿标线从远端缩短传感带，保留靠近读出器的测点。",
  "Independent sensing points.": "独立测点。",
  "Each sensor has a dedicated signal wire.": "每个测点都有独立的信号线。",
  "Inside the reader.": "读出器内部。",
  "The 63 × 40 mm reader has an OLED screen and two buttons. Its circuit board and battery sit inside the black case.":
    "读出器长 63 毫米，宽 40 毫米，配有 OLED 屏幕和两枚按键。黑色外壳内是电路板和电池。",
  "Layer by layer.": "逐层展开。",
  "The strip can be replaced separately. The reader stays in use.": "传感带可以单独更换，读出器继续使用。",
  "Sensor layout": "测点布局",
  "A flexible linear array follows narrow or curved contact areas. Marked gaps allow the same strip to fit different lengths.":
    "柔性线阵顺着狭窄或弯曲的接触面铺设。借助测点之间的标线，同一规格的传感带可适配不同长度。",
  "Data acquisition": "数据采集",
  "The front end conditions the electrical signals for the ESP32-S3 SuperMini. The circuit and each channel’s calibration still need bench testing.":
    "前端电路对信号进行调理，再交给 ESP32-S3 SuperMini 处理。电路性能和各通道的标定仍需台架验证。",
  "Wireless interface": "无线连接",
  "The proposed interface lets a fitter select points, record changes and compare sessions. Processing readings locally would limit transfers of sensitive data.":
    "设想中的界面支持选择测点、记录变化和对比多次适配。尽量在本地处理读数，可以减少敏感数据的传输。",
  "Service and cost": "维护与成本",
  "Separating the module and strip simplifies replacement. Bench trials will compare cost and performance with single sensors and fixed arrays.":
    "读出器与传感带可以分开更换。我们计划通过台架试验，与单点传感器和固定阵列比较成本和性能。",
  "See a fitting review": "了解适配复查",
  "Top view of the controller and all eight sensors": "控制器和全部八个测点的俯视图",
  Reader: "读出器",
  "Cut marks": "裁切标线",
  "Sensing points": "测点",
  "An exploded view of the case, battery, circuit board and sensor layers":
    "外壳、电池、电路板及传感层的分解图",
  "Enlarge an exploded view of the case, battery, circuit board and sensor layers":
    "放大查看外壳、电池、电路板及传感层的分解图",
  "Inspect the eight sensors, marked cut lines and reusable reader.":
    "近看八个测点、裁切标线和可重复使用的读出器。",
  "PerfuBand — How to Use": "PerfuBand — 使用方式",
  "Start where": "从疼的地方",
  "it hurts.": "开始。",
  "Start with the wearer’s description. Compare nearby points inside an ankle-foot brace.":
    "先听佩戴者描述不适的位置，再比较踝足支具内相邻测点的压力。",
  "Find the area": "找到对应区域",
  "The wearer points to a sore patch. The fitter locates the corresponding section of the brace.":
    "佩戴者指出疼痛部位，适配师在支具内找到对应区域。",
  "Choose the length": "选择长度",
  "Align the strip with the model’s curve. Keep the reader outside the pressure area and choose a mark just beyond the last sensor needed.":
    "沿模型曲面放置传感带，读出器避开受压区。找到最后一个需要保留的测点，再选定它外侧的裁切线。",
  "Compare nearby points": "比较相邻测点",
  "The fitter would compare the point nearest the sore area with its neighbors.":
    "适配师可以对照最靠近疼痛部位的测点及两侧测点的读数。",
  "Repeat the check": "再次检查",
  "After adjusting a pad, the fitter could recheck the same locations and ask the wearer what feels different.":
    "调整衬垫后，适配师可以复查同样的位置，询问佩戴者的感受有何变化。",
  "Cut to fit.": "按需裁切。",
  "Choose the last sensor to keep.": "选择要保留的最后一个测点。",
  "Layout preview only. The proposed procedure calls for powering off the reader, cutting at a marked line and sealing the exposed edge. Insulation and signal continuity after trimming still need verification.":
    "这里只预览布局。拟议流程包括关闭读出器电源、沿标线裁切和密封切口。裁切后的绝缘性和信号连续性仍待验证。",
  "Compare fitting sessions.": "对照每一次适配。",
  "The planned Bluetooth interface would keep processing local where possible.":
    "规划中的蓝牙应用将尽量在本地处理数据。",
  Connect: "连接",
  "Check the reader’s status and choose the active points.": "检查读出器状态，选择要启用的测点。",
  View: "查看",
  "Follow live readings over time, compare neighboring points and flag areas of higher pressure.":
    "跟踪实时读数，比较相邻测点，标出压力较高的位置。",
  "Save and export": "保存与导出",
  "Save sessions under different wearing conditions. Compare changes and export records for professional review.":
    "保存不同佩戴条件下的记录，对比变化，并导出供专业人员复核。",
  "Follow the signal": "追踪信号路径",
  "The reader and the connection to point 01": "读出器与 01 号测点的连接处",
  "Enlarge the reader and the connection to point 01": "放大查看读出器与 01 号测点的连接处",
  "Follow a proposed fitting review and preview how to adjust the length of the band.":
    "了解设想中的适配复查流程，预览如何调整传感带长度。",
  "PerfuBand — Technology": "PerfuBand — 技术原理",
  "From contact": "从接触",
  "to a reading.": "到读数。",
  "Follow the signal.": "追踪信号路径。",
  "Follow eight FSR402 signals through the PerfuBand reader and try the voltage-to-pressure calculation in firmware v0.2.":
    "了解 PerfuBand 读出器如何处理八路 FSR402 信号，试算 v0.2 固件如何将电压换算为压强。",
  "Step 1, Contact force": "第 1 步，接触力",
  "Step 2, Eight signal lines": "第 2 步，八路独立信号",
  "Step 3, Voltage divider": "第 3 步，分压电路",
  "Step 4, Sequential sampling": "第 4 步，逐路采样",
  "Step 5, Active range": "第 5 步，识别测点范围",
  "Step 6, Pressure estimate": "第 6 步，压强估算",
  "Step 7, On the reader": "第 7 步，本机显示",
  "Step 8, In the browser": "第 8 步，网页读数",
  "Contact force": "接触力",
  "Each of the eight numbered pads contains a short-tail FSR402. When a brace presses harder on a pad, its electrical resistance falls.":
    "传感带的八个编号测点各有一片短脚 FSR402 压敏电阻。支具压得越紧，对应测点的阻值就越低。",
  "Eight signal lines": "八路独立信号",
  "The pads share a 3.3 V supply on pin 01 of the ten-pin connector. Pins 03 through 10 return one signal per pad to the reader.":
    "十针插座的 01 脚为八个测点共用的 3.3 V 电源。每个测点各有一根信号线，依次通过 03 至 10 脚接回读出器。",
  "Voltage divider": "分压电路",
  "Each signal line connects to ground through its own 6.8 kΩ resistor. As the sensor resistance falls, the voltage at the junction rises.":
    "每根信号线都通过一颗独立的 6.8 kΩ 电阻接地。传感器阻值下降时，两颗电阻之间的电压随之升高。",
  "Sequential sampling": "逐路采样",
  "The ESP32-S3 scans eight ADC1 inputs in sequence, aiming for one scan every 25 ms. On each input it discards the first reading, then averages six more and rounds to the nearest millivolt.":
    "ESP32-S3 依次扫描 ADC1 的八路输入，目标是每 25 ms 扫描一轮。切换通道后，固件丢弃首个读数，将随后六次采样的均值四舍五入到整数毫伏。",
  "Active range": "识别测点范围",
  "A new pad qualifies after three consecutive readings of at least 120 mV. If pad 03 qualifies first, pads 01–03 stay active even after release. This also lets the reader work with a shorter strip.":
    "新测点连续三次读到至少 120 mV 后，读出器就能识别它。例如，若先识别到 03 号，01 至 03 号都会启用，松手后仍保持有效。裁短的传感带也能这样确定范围。",
  "Pressure estimate": "压强估算",
  "Firmware v0.2 converts millivolts back to resistance. It estimates force between two points on the FSR402 curve, then divides by the assumed contact area to estimate pressure.":
    "v0.2 固件先把毫伏值换算成阻值，再根据 FSR402 曲线上相邻的两个数据点插值估算受力，最后用力除以假定的接触面积，得到压强估计值。",
  "On the reader": "本机显示",
  "The 128 × 64 OLED shows readings in mV or kPa. The indicator can compare a selected pad, the highest reading in CMP mode or the mean in MAP mode against a demonstration threshold.":
    "128 × 64 的 OLED 屏可显示毫伏值或千帕值。指示灯可将单个测点的压强、CMP 模式的最大压强或 MAP 模式的平均压强与演示阈值比较。",
  "In the browser": "网页读数",
  "The reader hosts a local control page on its Wi-Fi hotspot. The Bluetooth monitor on this site receives millivolts, calculates pressure and can retrieve records saved while disconnected.":
    "读出器通过 Wi-Fi 热点提供本地控制页。本站的蓝牙监测页接收各路毫伏值并换算压强，还能读取断开连接期间保存在设备上的记录。",
  "How much pressure does 1650 mV represent?": "1650 mV 对应多大的压强？",
  "At half the supply voltage, the sensor and pull-down resistances are equal. The firmware estimates 21.9 kPa. Move the slider to try another voltage.":
    "当分压点电压为电源电压的一半时，传感器与下拉电阻的阻值相等，固件估算的压强为 21.9 kPa。拖动滑杆，试试其他电压。",
  "One FSR402 between 3.3 V and the ADC input, with a 6.8 kilohm resistor from the input to ground":
    "单路分压电路，FSR402 接在 3.3 V 电源和 ADC 输入之间，6.8 千欧电阻从输入端接地",
  "Sensor resistance": "传感器阻值",
  "Estimated pressure": "估算压强",
  "Simulated input": "模拟输入电压",
  "Example voltages": "示例电压",
  "Why can an active pad show zero? Three consecutive readings at 120 mV can activate it, but the force curve still gives zero at 206 mV. At 207 mV the estimate rises to 2.1 kPa.":
    "为什么已识别的测点会显示零？连续三次读到 120 mV 即可触发识别，但即使电压升到 206 mV，曲线给出的压强仍为零。升至 207 mV 时，估算值才达到 2.1 kPa。",
  "From voltage to resistance": "从电压反推阻值",
  "For a positive input V in millivolts, the firmware rounds resistance R down to whole ohms. At 1650 mV the result is 6800 Ω. At zero volts the calculation is undefined, so the display above omits resistance.":
    "输入电压 V 以毫伏为单位。电压大于零时，固件将计算出的阻值 R 向下取整到欧姆。代入 1650 mV，得到 6800 Ω。电压为零时无法反推阻值，演示中以短横线表示。",
  "From force to pressure": "从受力估算压强",
  "On the sensor curve, 7410 Ω corresponds to 250 gf and 6470 Ω to 300 gf. Linear interpolation at 6800 Ω gives a force F of about 282.45 gf. Rounding to tenths gives a pressure P of 21.9 kPa.":
    "曲线上，7410 Ω 对应 250 克力，6470 Ω 对应 300 克力。对 6800 Ω 做线性插值，得到力 F 约为 282.45 克力。换算后保留一位小数，压强 P 为 21.9 kPa。",
  "The conversion assumes uniform loading across a 12.7 mm diameter circle. The curve is an approximation from the manufacturer’s graph. The firmware caps the display at 154.8 kPa. Each pad still needs individual calibration.":
    "换算假设直径 12.7 mm 的圆形区域均匀受力。固件采用的曲线近似取自厂商图表，显示上限为 154.8 kPa。每个测点仍需单独标定。",
  "What gets recorded?": "读出器记录了什么？",
  "Live readings over Bluetooth": "蓝牙实时读数",
  "The reader aims to send a 20-byte Bluetooth Low Energy frame every 100 ms. It carries a format version, a channel mask, a sequence number and eight millivolt readings. A missing reading has a separate code, so the browser can distinguish it from a valid zero.":
    "读出器以 100 ms 为目标间隔，通过低功耗蓝牙发送 20 字节的数据帧。每帧包含格式版本、通道掩码、序号和八路毫伏值。缺失读数有专用编码，网页能将其与有效的零值区分开。",
  "The eight channels are sampled in sequence. Display updates, flash writes and network traffic can delay a frame.":
    "八路信号依次采样。屏幕刷新、闪存写入和网络通信都可能使数据帧延迟。",
  "One offline record per minute": "离线记录，每分钟一条",
  "While powered, the reader stores each pad’s mean voltage once a minute. It counts zeros and skips missing readings. For example, 1600 mV, a missing sample and 1700 mV average to 1650 mV. Converting this mean to pressure cannot recover a brief peak.":
    "只要保持供电，读出器就会每分钟记录各路的平均电压。零值计入平均，缺失值跳过。例如，三次读数为 1600 mV、缺失、1700 mV，均值是 1650 mV。由平均电压换算出的压强无法还原短时峰值。",
  "Flash holds up to 40,320 rows, about 28 days of continuous recording. On reconnection the browser retrieves up to 64 rows at a time, stores them locally and can export them as CSV files in a ZIP archive.":
    "闪存最多保存 40,320 条记录，约合连续运行 28 天。重连后，浏览器每批最多同步 64 条，保存在本机，并可将 CSV 文件打包为 ZIP 导出。",
  "Checking the prototype on the bench.": "怎样在台架上验证？",
  "To check the wiring, press pad 08, then load each pad separately. Only the corresponding voltage should rise appreciably. An active range of eight alone cannot confirm correct wiring. In particular, pads 07 and 08 connect to GPIO9 and GPIO8 in that order.":
    "核对接线时，先按压 08 号，再逐点加载。每次应只有相应通道的电压明显上升。即使显示八路全部启用，也不能证明接线正确。尤其要核对 07、08 号分别连接 GPIO9、GPIO8。",
  "For calibration, keep the contact area, position and dwell time fixed. Record the reference force and raw millivolts as the load rises and falls. These checks are for a bench prototype. Pressure estimates and demonstration thresholds should not guide treatment or adjustments to a medical device.":
    "逐路标定时，固定压头位置、接触面积和停留时间，分别记录加载与卸载时的参考力和原始毫伏值。当前设备是台架原型，压强估算值和演示阈值不能用于决定治疗方案或调整医疗器具。",
  "Read the v0.2 Technical Manual (PDF) →": "阅读 v0.2 技术手册（PDF）→",
  "Exploded view of a sensor face, conductive base and traces":
    "压感面、导电基座与走线的分层视图",
  "Enlarge the view of the sensor face, conductive base and traces":
    "放大查看压感面、导电基座与走线",
  "Signal path": "信号路径",
  "Previous step": "上一步",
  "Next step": "下一步",
  "What we’ll test.": "如何验证？",
  "The 3D layout is complete. Next we’ll test the sensors, cut edges, wireless link and fit on simulated limbs and braces.":
    "三维布局已完成。下一步将在模拟肢体和支具上，测试传感器、裁切边缘、无线连接与贴合情况。",
  of: "/",
  "Our target for finding a hidden load on a brace model.": "在支具模型上定位隐藏载荷的目标命中次数。",
  "Every remaining sensor should respond after an eight-point strip is trimmed to five.":
    "八点传感带裁至五点后，剩余五个测点应全部响应。",
  "Bench targets only. We’ll also record setup time. No accuracy data or clinical outcomes are available yet.":
    "以上均为台架试验目标。我们还将记录布置时间。目前尚无准确度数据或临床结果。",
  "Six planned tests.": "六项试验计划。",
  "All tests": "全部",
  Sensing: "传感",
  Band: "条带",
  System: "系统",
  "6 of 6": "6 / 6",
  Test: "试验",
  Method: "方法",
  Measures: "指标",
  "Pressure calibration": "压力标定",
  "Apply and release reference pressure in steps.": "分级施加标准压力，再逐级卸载。",
  "Error, repeatability, hysteresis and range": "误差、重复性、迟滞和量程",
  "Point consistency": "测点一致性",
  "Apply the same reference pressure to each point.": "向每个测点施加相同的标准压力。",
  "Channel variation and crosstalk": "通道差异和串扰",
  "Reliability after trimming": "裁切后可靠性",
  "Retest retained points before and after a cut at a designated mark.":
    "沿指定标线裁切，对比裁切前后保留测点的表现。",
  "Channel availability, reading deviations and insulation integrity": "通道可用性、读数偏差和绝缘完整性",
  "Flex and durability": "弯曲与耐久性",
  "Repeat loading and bending at different curvatures.": "在不同曲率下反复加载和弯折。",
  "Signal drift and circuit damage": "信号漂移和电路损伤",
  "Bluetooth performance": "蓝牙性能",
  "Record data during continuous transmission.": "连续传输时记录数据。",
  "Sample rate, packet loss, latency and battery life": "采样率、丢包率、延迟和续航时间",
  "Fit in use": "贴合情况",
  "Fit the band to simulated limbs and braces and compare measurements.":
    "在模拟肢体和支具上安装传感带，对比测量结果。",
  "Setup time, pressure detection and interference with the original fit":
    "布置时间、压力检出情况和对原有贴合状态的影响",
  "Limits of pressure sensing.": "压力读数的边界。",
  "PerfuBand is designed to measure contact pressure. It cannot measure blood pressure, blood flow, oxygen saturation or tissue perfusion.":
    "PerfuBand 的设计用途是测量接触压力。它不能测量血压、血流、血氧饱和度或组织灌注。",
  "A pressure reading alone cannot diagnose ischemia, predict injury or replace a clinical assessment. We use no universal threshold for safe pressure.":
    "单凭压力读数无法诊断缺血、预测损伤或替代临床评估。我们没有设定通用的安全压力阈值。",
  "Human testing requires electrical, skin-contact and mechanical safety assessments, appropriate ethics review and informed consent. Commercial medical use also requires a review of applicable regulations.":
    "开展人体试验前，需要评估电气、皮肤接触和机械安全性，完成相应伦理审查并取得知情同意。面向医疗市场还需评估适用的法规要求。",
  "Explore the business model": "探索商业模式",
  "Filter tests": "筛选试验",
  "Six planned tests for calibration, trimming, repeated bending, wireless transmission and fit.":
    "了解标定、裁切、反复弯折、无线传输和贴合等六项试验计划。",
  "PerfuBand — Business": "PerfuBand — 商业分析",
  "A fitting kit for clinics.": "给适配机构的一套工具。",
  "One reusable reader, two marked strips and a channel checklist. Orthotics clinics could order a kit directly after a demonstration.":
    "一台可复用读出器、两条带裁切标线的传感带，以及一份通道检查表。矫形器适配机构可以在观看演示后直接订购套装。",
  "What would it cost?": "一套多少钱？",
  "Proposed prices in Chinese yuan. We’ll test them with clinics and compare them with supplier quotes and assembly costs.":
    "以下是拟议的人民币试价。我们计划向适配机构了解价格接受度，并对照供应商报价和装配成本进行核算。",
  "Evaluation kit": "评估套装",
  "One reader and two strips": "一台读出器和两条传感带",
  "Extra strips": "加购传感带",
  "¥220 each": "每条 ¥220",
  "1 reader · 2 strips": "1 台读出器 · 2 条传感带",
  "Illustrative estimate. The proposed kit includes software for viewing and saving readings. Future versions could support multiple readers.":
    "仅供估算。拟议套装包含用于查看和保存读数的软件，后续版本可考虑支持多台读出器。",
  "From bench to clinic.": "从台架走向适配机构。",
  "A clinic could pay for a bench trial using a spare ankle-foot brace. Its fitter would locate a hidden load and compare the result with the known position.":
    "适配机构可以付费使用备用支具进行台架评估，由适配师定位隐藏的载荷，再与已知位置对照。",
  "Rehabilitation centers and research teams could also evaluate the kit. Clinical and home use would require further testing.":
    "康复中心和研究团队也可以参与评估。临床及居家使用仍需进一步验证。",
  "Wearers and fitters": "佩戴者与适配师",
  "The wearer describes a sore spot. An orthotist checks a brace before and after adjusting a pad.":
    "佩戴者描述疼痛位置后，矫形器师可以比较调整衬垫前后的支具压力。",
  Demand: "需求",
  "Estimate demand from clinic visits and expected strip use. Track paid evaluations and repeat orders.":
    "根据适配机构的接诊量和传感带预计用量估算需求，跟踪付费评估和复购情况。",
  "Cost per kit": "单套成本",
  "Price the sensors, board, battery and case. Include assembly, testing, discarded strips, packaging, shipping and support.":
    "核算传感器、电路板、电池和外壳的成本，并计入装配、测试、报废、包装、运输和支持费用。",
  "Development funding": "研发资金",
  "A student innovation grant could cover prototypes and calibration equipment. Paid clinic trials could fund later evaluation. The budget depends on supplier quotes.":
    "学生创新资助可用于原型和标定设备。机构付费试用有望支持后续评估，具体预算取决于供应商报价。",
  "One row or a full map?": "一排测点，还是整面压力图？",
  "Fitters use skin checks, touch and the wearer’s feedback. A single force sensor tests one spot at a time.":
    "适配师通常结合皮肤检查、触诊和佩戴者反馈来判断。单个力传感器一次只能检查一处。",
  "maps pressure across a larger area with a thin, flexible sensor.":
    "可通过薄型柔性传感器绘制更大范围的压力分布图。",
  "PerfuBand trades surface coverage for a narrow row of numbered points. We plan to test each marked length on different curves to see how reliably a fitter can repeat a check.":
    "PerfuBand 将测点集中在一条窄带上，覆盖范围有限。我们计划在不同曲面上逐一测试各个裁切长度，评估适配师能否稳定复查相同位置。",
  "Meet the team": "认识团队",
  "The reusable data module": "可重复使用的数据采集模块",
  "Numbered pads on the clear film": "透明薄膜上的编号测点",
  "Fewer strips": "减少传感带",
  "More strips": "增加传感带",
  "PerfuBand following a curved surface": "沿曲面贴合的 PerfuBand",
  "Enlarge perfuband following a curved surface": "放大查看沿曲面贴合的 PerfuBand",
  "Explore the proposed clinic kit, pricing, customers, costs and funding for PerfuBand.":
    "了解 PerfuBand 的拟议套装、定价、客户、成本和资金计划。",
  "PerfuBand team portrait with Jobs, Vivian, Lambert and Evelyn from left to right":
    "PerfuBand 团队合照，从左到右依次为 Jobs、Vivian、Lambert 和 Evelyn",
  "Enlarge the team photo": "放大查看团队合照",
  "Why we numbered the sensors.": "为什么要给测点编上号码？",
  "Team members.": "团队成员。",
  "Enlarge portrait": "放大查看个人照",
  "I’m Lambert Chen, a student at Beijing 101 High School and an aspiring engineer driven by a fundamental question:":
    "我是 Lambert Chen，就读于北京一〇一中学，立志成为一名工程师。有一个问题始终引导着我的探索：",
  "How can we use technology to expand the limits of what people are able to do?":
    "我们如何借助技术，拓展人的能力边界？",
  "My interests span electrical engineering, computer science, mathematical modeling, and biomedical innovation. As the team leader and CTO of PerfuBand, I led the engineering process from initial concept to functional prototype. My work encompasses sensor integration, circuit and PCB design, mechanical engineering, 3D modeling, embedded firmware, prototype assembly, and experimental validation. I also developed our Bluetooth-enabled real-time monitoring system, interactive 3D product experience, and bilingual website, while coordinating the team’s overall technical direction.":
    "我对电气工程、计算机科学、数学建模和生物医学创新都很感兴趣。作为 PerfuBand 的队长兼首席技术官，我带领团队将最初的构想做成了可运行的原型。我负责传感器集成、电路与印刷电路板（PCB）设计、机械结构设计、三维建模、嵌入式固件开发、原型组装和实验验证。我还开发了基于蓝牙的实时监测系统、交互式三维产品展示和双语网站，并统筹团队的整体技术方向。",
  "Beyond PerfuBand, my ambition is to devote my career to developing accessible medical technologies that bridge the gap between scientific breakthroughs and everyday human needs.":
    "在 PerfuBand 之外，我希望未来能致力于研发更多人用得起的医疗技术，让科学突破真正回应人们的日常需求。",
  "I envision a world where physical limitations no longer dictate a person’s freedom, opportunities, or quality of life.":
    "我期待有一天，身体上的限制不再决定一个人的自由、机遇和生活质量。",
  "Having earned multiple international awards in biology and chemistry, alongside a Global Team Silver Award in the National Economics Challenge, I have developed an interdisciplinary background spanning biomedical research, mathematical modeling, and business strategy.":
    "我在国际生物学和化学竞赛中多次获奖，并在全美经济学挑战赛（National Economics Challenge）中获得全球团队银奖。这些经历让我积累了生物医学研究、数学建模和商业战略方面的跨学科经验。",
  "At PerfuBand, I spearheaded biomechanical research and the development of our multi-point pressure monitoring system.":
    "在 PerfuBand，我牵头开展生物力学研究，主导了多点压力监测系统的研发。",
  "By integrating tissue biomechanics with flexible sensing technology, I designed our eight-point sensor configuration, developed the pressure analysis framework, and established experimental validation protocols.":
    "我将组织生物力学与柔性传感技术相结合，设计了八个压力测点的布局，构建了压力分析框架，并制定了实验验证方案。",
  "I also coordinated interdisciplinary collaboration, oversaw product development, and formulated our commercialization strategy, ensuring that scientific innovation remained aligned with practical feasibility and market accessibility.":
    "我还协调跨学科合作，统筹产品开发，并制定商业化策略，确保团队在探索新技术的同时，也考虑产品能否实际应用、目标用户能否方便地获得它。",
  "I want wearers and orthotists to see how pressure changes when a brace is adjusted.":
    "我希望佩戴者和矫形器师都能看到调整支具后压力如何变化。",
  "I aspire to bridge the gap between cutting-edge biomedical innovation and real-world accessibility, making precision rehabilitation affordable and accessible to millions of people worldwide.":
    "我希望将前沿生物医学成果带入日常生活，让全球数百万人都能获得并负担得起精准康复服务。",
  "As PerfuBand’s Branding & Creative Director, I lead our brand strategy, visual identity, and creative communication.":
    "作为 PerfuBand 的品牌与创意总监，我负责品牌战略、视觉识别和创意传播。",
  "I develop our brand narrative, direct our promotional video, and shape how we present our innovation to potential users and partners. My goal is to translate complex biomedical engineering into compelling stories that connect technology with real human experiences.":
    "我构思品牌故事，执导宣传片，并策划如何向潜在用户和合作伙伴介绍我们的创新成果。我希望用引人入胜的故事讲清复杂的生物医学工程原理，让人们从真实的生活经历中理解技术的意义。",
  "Beyond PerfuBand, I serve as Creative Director for my team at the New York Academy of Sciences’ Junior Academy and have written, directed, and produced an internationally award-winning short film. I also founded Blintensil, an AI-powered assistive device designed to help visually impaired individuals dine more independently.":
    "在 PerfuBand 之外，我还在纽约科学院 Junior Academy 项目中担任所在团队的创意总监。我曾担任一部国际获奖短片的编剧、导演和制片人，还创立了 Blintensil 项目，利用人工智能开发辅助设备，帮助视障人士更独立地用餐。",
  "I aspire to bridge engineering and storytelling, making meaningful innovations understood, trusted, and accessible to those who need them most.":
    "我希望把工程与叙事结合起来，让最需要这些创新成果的人能够理解它们、信任它们，并真正用上它们。",
  "I’m Vivian Zhang, a student at Beijing 101 High School. I want to use math and business sense to help good technology get off the ground. When people ask what a technology can do, I start by asking where the money will come from and where it should go.":
    "我是 Vivian Zhang，就读于北京一零一中学，想做的就是用数学和商业逻辑把技术托住。别人问技术能做什么，我总先问另一件事。钱从哪来，又该花到哪去？",
  "How do we keep promising technology from getting stuck at the prototype stage because the money runs out?":
    "我们如何让一项好技术，不因为钱而停在原型阶段？",
  "As PerfuBand’s CFO, I raise funds and manage our budget. I estimate what each component will cost at every stage, from our first prototype to mass production. I use those figures to build budgets and cash flow models, then plan our fundraising in stages so the team knows what to fund next and how much we still need.":
    "在 PerfuBand，我是 CFO，管筹资，也管整张钱的表。从原型到量产，我把成本一路拆到元器件，做成预算和现金流模型，再排成分阶段的筹资方案——团队永远知道下一笔钱该去哪、还差多少。",
  "I reach out to sponsors and nonprofit organizations on and off campus, write pitches in Chinese and English, and use regression and time series models to forecast when funds will come in and how many prospects will become sponsors. I also use AI to research potential funders and refine our pitches. I work out our pricing, too. If we say PerfuBand is affordable, I want to be able to show it in a spreadsheet.":
    "我对接校内外赞助和公益资源、写双语 pitch，用回归和时序模型预测筹款节奏与赞助转化，也让 AI 帮我做资助方画像、一轮轮改材料。定价同样是我算的。所谓“用得起”，得能落到一张表里，而不是一句漂亮话。",
  "Math has consequences beyond the page. It helps decide who gets the resources they need. I give my teammates informal lessons in financial modeling and Python, translating complicated spreadsheets into plain language. On my own, I study valuation, portfolio theory, and how large language models work. I’ve won several national awards in radio engineering, mathematical modeling, and quantitative research. At the whiteboard or out on the court, I’m the same slightly unreasonable optimist.":
    "我信数学不只写在纸上，它决定资源流向谁。所以我给队友开财务模型和 Python 的小灶，把复杂的表拆成人话。我也自己琢磨估值框架、投资组合理论和大语言模型的底层机制，从无线电工程到数学建模、量化研究，国家级奖项拿过不少。白板前和球场上，我大概都是同一种人——带着点不讲道理的乐观。",
  "I hope that one day, a good idea’s chances of survival will depend entirely on its merits, regardless of who can afford it.":
    "我期待有一天，一个好想法能不能活下来，只取决于它够不够好，而不是谁付得起。",
  "References and acknowledgments.": "参考资料与致谢。",
  "We thank the authors and organizations listed below. Though they are outside our team, their published work helped us understand the challenges of measuring pressure and informed the design of PerfuBand.": "感谢以下资料的作者和相关机构。虽然他们并非团队成员，但他们公开的研究和资料帮助我们理解了压力测量中的难点，为 PerfuBand 的设计提供了参考。",
  "PerfuBand — Team": "PerfuBand — 团队",
  "We’re the team": "认识我们，",
  "behind PerfuBand.": "PerfuBand 团队。",
  "We’re a student team in the Conrad Challenge’s Health & Nutrition category. We want wearers and fitters to be able to point to the same spot inside a brace.":
    "我们是参加康莱德挑战赛健康与营养赛道的学生团队。我们希望佩戴者和适配师能在支具内找到彼此说的同一个位置。",
  "Why we numbered": "为什么要给测点",
  "the sensors.": "编上号码？",
  "A brace needs to support the body and stay in place. Posture and strap tension can shift pressure. Sustained pressure in one spot can irritate the skin or injure tissue.":
    "支具需要支撑身体并保持稳定。姿势和绑带松紧变化都可能引起压力转移。局部持续受压可能刺激皮肤或损伤组织。",
  "Clinicians draw on experience, skin checks and the wearer’s feedback. These observations can miss changes between visits. Pressure sensors can fill in some of the gaps, but their thickness and placement can also change the fit being measured.":
    "临床人员会结合经验、皮肤检查和佩戴者反馈进行判断。两次复查之间发生的变化可能难以察觉。压力传感器可以补充信息，自身厚度和放置位置也可能改变原有的贴合状态。",
  "A number gives the wearer and fitter a place to start. They can compare adjacent points and return to the same spot after an adjustment.":
    "一个编号，让佩戴者和适配师有了共同的参照。他们可以比较相邻测点，也能在调整后回到同一处复查。",
  "Our design principles.": "我们的设计原则。",
  "Listen first.": "先听佩戴者说。",
  "Start with the wearer’s description of discomfort. Use pressure readings to guide the conversation.":
    "从佩戴者描述的不适出发，让压力读数帮助双方沟通。",
  "Keep it practical.": "方便重复检查。",
  "A reusable reader and a narrow strip could make repeat checks easier for small clinics.":
    "可复用的读出器和窄传感带，有望让小型机构更方便地开展复查。",
  "Show the evidence.": "说明证据边界。",
  "Distinguish measured points from gaps and test results from design goals.":
    "区分实际测点和测点间的空白，也区分试验结果和设计目标。",
  "References.": "参考资料。",
  "Discover PerfuBand": "认识 PerfuBand",
  "Enlarge cutting guides between numbered sensors on a clear strip":
    "放大查看透明传感带上测点之间的裁切线",
  "The student team behind the PerfuBand concept, our design principles and research sources.":
    "了解提出 PerfuBand 概念的学生团队、设计原则和研究资料。",
  "Pressure distribution": "压力分布",
  "Fitting examples": "适配示例",
  "Ankle-foot brace": "踝足支具",
  "Slide along the strip to simulate pressure.": "沿传感带滑动，模拟不同位置受压。",
  "Simulated pressure peak": "模拟压力峰值测点",
  "Pause pressure demo": "暂停压力演示",
  "Play pressure demo": "播放压力演示",
  "Enlarge pressure demo": "放大压力演示",
  "Simulated pressure": "模拟压力",
  "Low": "低",
  "High": "高",
  "Peak": "最高点",
  "Where does it press?": "哪里受压最重？",
  "PerfuBand measures pressure at up to eight points inside an ankle-foot brace.":
    "PerfuBand 贴合踝足支具的内壁，可同时测量多达 8 个位置的压力。",
  "One reusable reader.": "一台读出器，多次使用。",
  "The 63 mm reader sits outside the pressure area. A 10-pin connector links it to the strip.":
    "63 毫米长的读出器置于受压区域之外，通过 10 针接口连接传感带。",
  "The lid lifts to reveal the board and battery. Each sensing pad sits above a conductive base.":
    "上盖下方是电路板和电池。每个测点的压感面下都有导电基座。",
  "Page navigation": "页面导航",
  "Next section": "下一屏",
  "Explore in 3D.": "探索 3D 模型",
  "Locating pressure": "定位压力",
  "Before and after": "调整前后",
  "Reader rotation": "旋转读出器",
  "Rotatable 63 mm reader":
    "可旋转查看的 63 毫米读出器",
  "Rotate left": "向左旋转",
  "Rotate right": "向右旋转",
  "Drag to rotate": "拖动旋转",
  Strip: "传感带",
  Layers: "分层结构",
  "A closer look.": "近看 PerfuBand",
  "Choose a view": "选择视角",
  "A flexible pressure strip for the inside of an ankle-foot brace.":
    "贴合踝足支具内壁的柔性压力传感带。",
  "Eight numbered points. Each has a separate signal path to the reader.":
    "八个编号测点，各自通过独立的信号线连接读出器。",
  "Rotate the reader to see the OLED screen, two buttons, USB-C port and strip connector.":
    "旋转读出器，查看 OLED 屏幕、双按键、USB-C 接口和传感带插口。",
  "A separate battery, controller and flexible strip make the sensor assembly replaceable.":
    "电池、控制器和柔性传感带分开布置，方便单独更换传感组件。",
  "Top view of the reader and strip": "读出器与传感带的俯视图",
  "Last point to retain": "最后保留的测点",
  "Remove one point": "减少一个测点",
  "Points to keep": "保留的测点数",
  "Add one point": "增加一个测点",
  Reset: "重置",
  "Why the cut marks matter.": "裁切线为什么画在这里？",
  "Imagine a curve long enough for five points. If a fitter shortens the strip just after 05, the lines from 01 to 05 still run back to the reader. Each point has a signal line of its own. The five share a return line.":
    "假设一段曲面只能放下五个测点。沿 05 号测点之后的标线剪短，01 至 05 的走线仍然连回读出器。五个测点各有一条信号线，共用一条回线。",
  "That explains the layout. A real cut could still expose a conductor or damage a nearby trace. We plan to compare each retained channel before and after trimming, then repeat the check after bending the sealed edge.":
    "实际裁切时，切口可能露出导体，也可能损伤旁边的走线。我们计划对照裁切前后各保留通道的表现，再密封切口、弯折条带，重复检查。",
  "Back to point 04.": "回到 04 号测点。",
  "Imagine a wearer who feels a pinch near the rim of a brace. On the model, the fitter lines up point 04 with that spot and records where the strip starts. Points 03 and 05 give them two nearby places to compare.":
    "假设佩戴者觉得支具边缘有一处夹得疼。适配师在模型上把 04 号测点对准那个位置，记下传感带的起点。旁边的 03 和 05 号测点可以用来对照。",
  "After a pad adjustment, the fitter would line up the strip again and repeat the same movement. Did the wearer feel a change? Did the pressure move toward 03 or 05? Keeping the two answers together would help the fitter decide where to look next.":
    "调整衬垫后，适配师会重新对齐传感带，并重复相同的动作。佩戴者的感受变了吗？压力有没有向 03 或 05 号测点转移？把两个答案放在一起，有助于判断下一步应检查哪里。",
  "How would a blind test work?": "怎样做一次盲测？",
  "One team member would place a concealed load at a randomly chosen point on a brace model. Another would use the readings to identify the point and record a choice before seeing the answer.":
    "一名队员随机选择支具模型上的一个测点，在那里施加隐藏载荷。另一名队员只能根据读数判断位置，在揭晓答案前记录自己的选择。",
  "We would agree on the scoring rule in advance. An exact match would count as a hit. A neighboring point or a missing reading would count as a miss. We would keep every trial in the record, including the time it took to place the strip.":
    "评分规则会在试验前确定。只有完全对应才算命中，选中相邻测点或缺少读数都算未命中。我们会保留每一次试验记录，包括布置传感带花费的时间。",
  "Would a clinic order again?": "机构还会再次订购吗？",
  "A paid evaluation could tell us whether a clinic is willing to try the kit. A second order would answer a different question. Which fittings made the strip useful enough for the clinic to keep using it?":
    "一次付费评估可以告诉我们，机构是否愿意尝试这套工具。第二次订单则能帮助我们回答另一个问题。在哪些适配场景中，传感带值得机构继续使用？",
  "For each evaluation, we would track the number of checks, the strips used or discarded and the time spent on setup. Those figures would let us estimate cost per completed check and compare it with the clinic’s current approach.":
    "每次评估都计划记录检查次数、使用和报废的传感带数量，以及布置时间。由此可以估算完成一次检查的成本，并与机构现有的做法比较。",
  "What we want to ask wearers.": "我们想问佩戴者什么？",
  "When is a sore spot hardest to describe? Does it appear as soon as the brace goes on, or only after a particular movement? We want to hear how wearers describe that difference in their own words.":
    "什么时候最难说清痛在哪里？是刚戴上支具就有感觉，还是只有做某个动作才会疼？我们希望听佩戴者用自己的话描述其中的区别。",
  "We would bring the same questions to fitters. What do they write down now, and what helps them find a spot again? Their answers would shape the spacing of the points and the information shown beside a reading.":
    "我们也想了解适配师的做法。他们现在会记下什么？哪些信息能帮助他们再次找到同一个位置？这些回答将影响测点间距的设计，以及读数旁需要显示哪些信息。",
};

Object.assign(translations, {
  "Side-mounted reader on an empty ankle-foot brace": "读出器侧装在未穿戴的踝足支具上",
  "Horizontal strip inside the liner, shown in section": "传感条沿内衬横卷的剖视图"
});

Object.assign(translations, {
  "Side view of the tapered ankle and heel cup": "支具踝部收窄与后跟托的侧视图",
  "Diagonal strap over the vented instep guard": "斜跨脚背透气护板的绑带",
  "Rear shell wrapped around the heel": "包覆后跟的弧形支具后壳"
});

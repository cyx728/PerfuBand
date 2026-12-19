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
  "Sample time": "采样时间",
  "Unit": "单位",
  "Point": "测点",
  "Selected point over the last 30 seconds": "所选测点最近 30 秒的读数",
  "Now": "现在",
  "Sensor points": "传感器测点",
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
  "PerfuBand prototype photos, design renders and OLED display checks.": "PerfuBand 原型实拍、设计渲染图和 OLED 屏幕验收图。",
  "Images are for reference only. The actual product may differ.": "图示可能与实际产品有所不同，请以实物为准。",
  "Display checks": "屏幕验收",
  "Early concept with a curved strip and translucent reader": "早期方案中的弧形传感带与半透明读出器",
  "OLED display checks in landscape and portrait orientations": "OLED 横屏与竖屏界面对照",
  "Early concept showing the strip inside a brace": "早期方案中的支具内壁贴合效果",
  "Eight numbered pads and the reader on a flat surface": "读出器与八个编号测点的平铺图",
  "Landscape OLED examples showing connection, pressure bars and a trace": "OLED 横屏示例，显示连接提示、压力条形图和曲线",
  "Early reader concept with a translucent case and strip connector": "早期读出器方案的透明外壳与传感带接口",
  "Portrait OLED examples showing sensor readings, Wi-Fi and Bluetooth": "OLED 竖屏示例，显示测点读数、Wi-Fi 和蓝牙信息",
  "Early concept showing the layers of sensing pad 04": "早期方案中 04 号测点的分层结构",
  "OLED preview of the sensor connection prompt": "OLED 连接传感带提示预览",
  "Early concept showing a cut between pads 05 and 06": "早期方案中 05 与 06 号测点之间的裁切位置",
  "Line drawing of the reader, buttons and USB-C port": "读出器、按键和 USB-C 接口示意图",
  "OLED preview of the eight channel voltage bars": "OLED 八通道电压条形图预览",
  "Early concept showing the reader assembly and sensing layers": "早期方案中的读出器和传感层分解图",
  "OLED preview of the voltage trace for a single channel": "OLED 单通道电压曲线预览",
  "Six early design studies of the reader and sensor strip": "读出器与传感带的六张早期设计图",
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
  "Interior of the prosthetic socket": "假肢接受腔内部",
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
  "Coming soon on Bilibili": "即将在哔哩哔哩发布",
  "Watch on Bilibili ↗": "前往哔哩哔哩观看 ↗",
  Contact: "联系我们",
  "Contact us": "联系我们",
  "PerfuBand 3D model": "PerfuBand 3D 整机模型",
  "Reset view": "重置视角",
  "Copy email address": "复制邮箱地址",
  "Email address copied": "邮箱地址已复制",
  "Email address selected. Copy it manually.": "已选中邮箱地址，请手动复制。",
  "Cut-to-fit pressure monitoring.": "按需裁切，测量接触压力。",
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
  "A wearer can point to a sore patch of skin. Finding that same spot inside a prosthetic socket is harder.":
    "佩戴者可以指出皮肤上哪里疼。要在假肢接受腔内壁找到对应的位置，却没那么容易。",
  "Give that spot": "给这个位置",
  "a number.": "一个编号。",
  "PerfuBand is a flexible strip designed to measure contact pressure at up to eight points inside a prosthetic socket or brace. Each number gives the wearer and fitter a shared reference.":
    "PerfuBand 是一条柔性传感带，设计用于测量假肢接受腔或支具内最多八处的接触压力。借助编号，佩戴者和适配师就能确认彼此说的是同一个位置。",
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
  "PerfuBand is a flexible pressure sensor strip for prosthetic sockets and braces.":
    "PerfuBand 是为假肢接受腔和支具设计的柔性压力传感带。",
  "PerfuBand — Design": "PerfuBand — 产品设计",
  "Flexible by design.": "顺着曲面，灵活贴合。",
  "Eight sensors follow the curve of a socket. A single reader collects their signals.":
    "八个测点沿接受腔内壁排列，由一个读出器采集信号。",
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
  "Start with the wearer’s description. Compare nearby points inside an ankle-foot brace or a prosthetic socket.":
    "先听佩戴者描述不适的位置，再比较踝足支具或假肢接受腔内相邻测点的压力。",
  "Find the area": "找到对应区域",
  "The wearer points to a sore patch. The fitter locates the corresponding section of the socket or brace.":
    "佩戴者指出疼痛部位，适配师在接受腔或支具内找到对应区域。",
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
  "Contact pressure": "接触压力",
  "A socket or brace presses against the body. The amount of pressure can change with posture, movement and fit.":
    "接受腔或支具与人体接触时会产生压力。姿势、动作和贴合程度都可能改变压力。",
  "Flexible strip": "柔性传感带",
  "Up to eight numbered sensing points follow a narrow curve. Each one samples a separate location.":
    "最多八个编号测点沿狭窄的曲面排列，分别采集对应位置的信号。",
  "Signal acquisition": "信号采集",
  "A sensing layer would change resistance under load. The front end converts this change into a signal the controller can read.":
    "传感层的电阻随受力变化。前端电路把变化转换成控制器可读取的信号。",
  Controller: "控制器",
  "The ESP32-S3 SuperMini collects the channels and prepares each signal for processing.":
    "ESP32-S3 SuperMini 汇集各通道的数据，为后续处理做准备。",
  Calibration: "标定",
  "A calibration function for each point maps its signal to a pressure estimate. Reporting in kPa requires calibration of pressure and effective area.":
    "每个测点用独立的标定函数把信号换算为压力估计值。以千帕为单位显示之前，还需标定压力和有效受力面积。",
  "BLE transfer": "低功耗蓝牙传输",
  "The planned wireless link carries data from the controller to the interface. Continuous transmission will be tested for delays and lost data.":
    "拟通过无线连接把数据从控制器传到应用界面。连续传输时的延迟和丢包情况仍需测试。",
  Interface: "应用界面",
  "The proposed interface lets the user connect a device, check its status and choose active points. Processing and display would stay local where possible.":
    "规划中的界面支持连接设备、查看状态和选择测点。数据处理和显示将尽量在本地完成。",
  Readings: "读数",
  "The interface would show changes over time, compare sessions and export records for review by rehabilitation professionals.":
    "界面将展示随时间变化的读数，支持对比和导出记录，供康复专业人员复核。",
  "Interlocking electrodes.": "交错排列的电极。",
  "The proposed sensor uses two sets of interlocking electrodes. Pressure changes the resistance of the layer above them, creating a signal the circuit can read.":
    "拟议的传感器采用两组交错的梳状电极。受压时，上方压阻层的电阻发生变化，电路由此获得可读取的信号。",
  "The sensing material, circuit and packaging still need prototype testing.":
    "传感材料、电路和封装仍需用原型验证。",
  "Calibrated point by point.": "逐点标定。",
  "At time": "在",
  ", the calibration function": "时刻，标定函数",
  "converts the raw signal": "将原始信号",
  "into a pressure estimate": "换算为压力估计值",
  ". Reporting results in kilopascals (kPa) requires calibration of both pressure and effective area.":
    "。以千帕（kPa）为单位报告结果之前，还需标定压力和有效受力面积。",
  "Peak pressure, averages and time under load can guide a review. Only eight locations are sampled. Any estimates between points must be labeled.":
    "峰值压力、平均压力和受压时长可为复查提供参考。传感带只在八个位置采样，测点之间的估计值必须注明。",
  "Exploded view of a sensor face, conductive base and traces":
    "压感面、导电基座与走线的分层视图",
  "Enlarge the view of the sensor face, conductive base and traces":
    "放大查看压感面、导电基座与走线",
  "Signal path": "信号路径",
  "Step 1, Contact pressure": "第 1 步，接触压力",
  "Step 2, Flexible strip": "第 2 步，柔性传感带",
  "Step 3, Signal acquisition": "第 3 步，信号采集",
  "Step 4, Controller": "第 4 步，控制器",
  "Step 5, Calibration": "第 5 步，标定",
  "Step 6, BLE transfer": "第 6 步，低功耗蓝牙传输",
  "Step 7, Interface": "第 7 步，应用界面",
  "Step 8, Readings": "第 8 步，读数",
  "Previous step": "上一步",
  "Next step": "下一步",
  "P sub i of t equals f sub i of s sub i of t":
    "测点 i 在时刻 t 的压力估计值等于标定函数作用于该点的原始信号",
  "Explore how each pressure sensor would translate a change in resistance to a reading.":
    "了解各个压力传感器如何把电阻变化转化为读数。",
  "What we’ll test.": "如何验证？",
  "The 3D layout is complete. Next we’ll test the sensors, cut edges, wireless link and fit on simulated limbs and braces.":
    "三维布局已完成。下一步将在模拟肢体和支具上，测试传感器、裁切边缘、无线连接与贴合情况。",
  of: "/",
  "Our target for finding a hidden load on a socket model.": "在接受腔模型上定位隐藏载荷的目标命中次数。",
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
  "One reusable reader, two marked strips and a channel checklist. Prosthetic and orthotic clinics could order a kit directly after a demonstration.":
    "一台可复用读出器、两条带裁切标线的传感带，以及一份通道检查表。假肢与矫形器适配机构可以在观看演示后直接订购套装。",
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
  "A clinic could pay for a bench trial using a spare socket. Its fitter would locate a hidden load and compare the result with the known position.":
    "适配机构可以付费使用备用接受腔进行台架评估，由适配师定位隐藏的载荷，再与已知位置对照。",
  "Rehabilitation centers and research teams could also evaluate the kit. Clinical and home use would require further testing.":
    "康复中心和研究团队也可以参与评估。临床及居家使用仍需进一步验证。",
  "Wearers and fitters": "佩戴者与适配师",
  "The wearer describes a sore spot. A prosthetist compares nearby points on the socket wall, or an orthotist checks a brace before and after adjusting a pad.":
    "佩戴者描述疼痛位置后，假肢师可以对照接受腔内壁的相邻测点。矫形器师也可以比较调整衬垫前后的支具压力。",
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
  "supports broader pressure mapping and can be trimmed into fingers.":
    "能绘制更大范围的压力分布图，也能裁成指状分支。",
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
  "As PerfuBand’s": "作为 PerfuBand 的",
  "Biomedical Research and Product Development Lead": "生物医学研究与产品研发负责人",
  ", I study how human tissue responds to pressure from braces and prosthetic sockets.":
    "，我关注支具或假肢接受腔与人体接触时，局部组织如何承受压力。",
  "I combined principles of tissue biomechanics with flexible sensing technology to design a system for measuring and analyzing pressure at multiple points.":
    "我将组织生物力学原理与柔性传感技术相结合，设计了多点压力监测与分析方案。",
  "By comparing readings along the strip, wearers and fitters can identify where pressure is concentrated and see how it shifts after an adjustment.":
    "通过比较传感带上不同测点的读数，佩戴者和适配师可以找出压力集中的位置，并观察调整后压力分布的变化。",
  "I measured the dimensions of each component and designed the first version of the reader’s enclosure. I also helped develop and refine the 3D model used on our website and in our project video.":
    "我测量了各个器件的尺寸，并设计了读出器的初版外壳。我还参与了官网和项目视频所用三维模型的开发与优化。",
  "I ranked first in my region in the biology track of the National Youth Talent Program and have earned":
    "我曾在全国中学生英才计划中取得生物学科自治区第一名，并在",
  "multiple awards in international biology and chemistry competitions.": "国际生物学和化学竞赛中多次获奖。",
  "References and acknowledgments.": "参考资料与致谢。",
  "We thank the authors and organizations listed below. Though they are outside our team, their published work helped us understand the challenges of measuring pressure and informed the design of PerfuBand.": "感谢以下资料的作者和相关机构。虽然他们并非团队成员，但他们公开的研究和资料帮助我们理解了压力测量中的难点，为 PerfuBand 的设计提供了参考。",
  "PerfuBand — Team": "PerfuBand — 团队",
  "We’re the team": "认识我们，",
  "behind PerfuBand.": "PerfuBand 团队。",
  "We’re a student team in the Conrad Challenge’s Health & Nutrition category. We want wearers and fitters to be able to point to the same spot inside a socket or brace.":
    "我们是参加康莱德挑战赛健康与营养赛道的学生团队。我们希望佩戴者和适配师能在接受腔或支具内找到彼此说的同一个位置。",
  "Why we numbered": "为什么要给测点",
  "the sensors.": "编上号码？",
  "A socket or brace needs to support the body and stay in place. Posture, anatomy and changes in residual limb volume can shift pressure. Sustained pressure in one spot can irritate the skin or injure tissue.":
    "接受腔或支具需要支撑身体并保持稳定。姿势、身体结构和残肢体积变化都可能引起压力转移。局部持续受压可能刺激皮肤或损伤组织。",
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
  "Prosthetic socket": "假肢接受腔",
  "Pause pressure demo": "暂停压力演示",
  "Play pressure demo": "播放压力演示",
  "Enlarge pressure demo": "放大压力演示",
  "Simulated pressure": "模拟压力",
  "Low": "低",
  "High": "高",
  "Peak": "最高点",
  "Where does it press?": "哪里受压最重？",
  "PerfuBand measures pressure at up to eight points inside an ankle-foot brace or a prosthetic socket.":
    "PerfuBand 贴合踝足支具或假肢接受腔的内壁，可同时测量多达 8 个位置的压力。",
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
  "A flexible pressure strip for the inside of a prosthetic socket or brace.":
    "贴合假肢接受腔或支具内壁的柔性压力传感带。",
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
  "Why calibration depends on the curve.": "曲面为什么会影响标定？",
  "A strip can bend before any test load touches it. To find out how much that matters, we plan to record a baseline on a flat surface and again on a curved fixture. We would keep the contact area and applied load the same for both trials.":
    "即使还没有施加试验载荷，传感带也可能已经弯曲。为了弄清这会带来多大影响，我们计划分别在平面和弧形夹具上记录基线，让两次试验的接触面积和施加载荷保持一致。",
  "We would then raise the load in steps and bring it back down. If a point gives two readings at the same load, the direction of the change matters. That difference, called hysteresis, belongs alongside the calibration curve.":
    "接着逐级加载，再逐级卸载。如果同一测点在相同载荷下出现两个读数，说明读数与加载方向有关。这种差异称为迟滞，应该和标定曲线一起呈现。",
  "How would a blind test work?": "怎样做一次盲测？",
  "One team member would place a concealed load at a randomly chosen point on a socket model. Another would use the readings to identify the point and record a choice before seeing the answer.":
    "一名队员随机选择接受腔模型上的一个测点，在那里施加隐藏载荷。另一名队员只能根据读数判断位置，在揭晓答案前记录自己的选择。",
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

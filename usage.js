// Additional translations for the user guide, v0.2.
Object.assign(translations, {
  "Start the PerfuBand reader, check the pads, connect and export records.":
    "了解 PerfuBand 读出器的操作、测点检查、连接和记录导出方法。",
  "Take your first reading.": "第一次测量。",
  "The reader works on its own. Pad 01 is closest to the plug and 08 is at the far end.":
    "读出器可独立使用，无需连接手机或电脑。01 靠近插头，08 位于传感条最远端。",
  "Buttons and display": "按键与显示",
  "Connect and record": "连接与记录",
  Troubleshooting: "故障排查",
  "Length preview": "裁切预览",
  "The reader is on the left. Pad 01 is next to the plug and pad 08 is at the far end.":
    "读出器在左侧。01 靠近插头，08 位于传感条远端。",
  "1. Plug in the strip": "1. 断电接入传感条",
  "Disconnect power. Face the display towards you with USB-C at the top. Keep the numbers visible and insert the rigid plug straight into the right socket.":
    "先断电。屏幕朝向自己，USB-C 口朝上，传感条的数字面朝向自己。握住硬质接头，平直插入右侧插座。",
  "2. Power up": "2. 接通电源",
  "Connect USB-C. The logo appears briefly, then the connection guide. If a pad is already under load, readings may appear immediately.":
    "接通 USB-C 电源。开机标志短暂显示后会出现连接提示。若已有测点受力，屏幕可能直接显示读数。",
  "3. Check the last pad": "3. 确认末端测点",
  "Press 08 for half a second, then release. When 8/8 appears, press pads 01 to 08 one at a time and check that each bar responds.":
    "按住 08 约半秒后松开。看到 8/8 后，依次轻按 01 至 08，确认每个测点对应的横条都有变化。",
  "Press the last connected pad. Pressing 03 enables 01–03 and leaves the other five at N/A. The range stays active after release. Press a more distant pad to extend it.":
    "按压已接入的最远测点。例如按压 03 后，01 至 03 有效，其余五路显示 N/A。松开后范围保持不变。按压更远的测点可以扩大范围。",
  "To shorten the range, release all pads. Hold both buttons for 3 seconds or select Rescan on the local page. After two blue flashes, press the new last pad. Test each pad separately, as a broken wire can read zero.":
    "要缩短范围，先松开所有测点。双键同按 3 秒，或在本地管理页点“重新识别”。蓝灯闪两次后，按压新的最远测点。断线也可能显示零，请逐路按压检查。",
  "Using a shorter strip": "使用较短的传感条",
  "Bench prototype. Pressure values are estimates. The default threshold is for demonstration only. Do not use these readings to guide treatment or adjust medical equipment.":
    "本设备为台架原型，压力读数是估算值。默认阈值仅供演示，请勿据此决定治疗或调整医疗器具。",
  "Blue key · SW1": "蓝色按键 · SW1",
  Tap: "单击",
  "Next active pad": "切换至下一有效测点",
  "Double tap": "双击",
  "Switch between kPa and mV": "切换 kPa 与 mV",
  Hold: "长按",
  "Switch between bars and graph": "切换条形图与曲线",
  "Black key · SW2": "黑色按键 · SW2",
  "Switch between MAP and CMP": "切换映射与比较",
  "One pad or all active pads": "切换焦点与综合",
  "Open Wi-Fi details": "打开 Wi-Fi 信息页",
  "Two buttons, six actions.": "两个按键，六种操作。",
  "Wait 0.3 seconds after a tap. Double-tap quickly. For a hold, press for about 0.75 seconds and release.":
    "单击后等 0.3 秒。双击时快速连按两下。长按约 0.75 秒后松开。",
  "Tap both buttons together and release to rotate the screen 90° clockwise. Holding both for 3 seconds resets strip detection and clears the live graph. The screen stays in its current orientation. Settings and minute records are preserved. Release both buttons before repeating.":
    "双键短按松开后，屏幕顺时针旋转 90°。双键同按 3 秒重置传感带检测。实时曲线清空，屏幕方向、设置和分钟记录保留。再次操作前请松开两键。",
  "On the information screens, tap SW2 to switch between Wi-Fi and Bluetooth. Tap SW1 to exit.":
    "进入信息页后，单击 SW2 切换 Wi-Fi 与蓝牙信息，单击 SW1 退出。",
  "Read the display and light.": "看懂屏幕与指示灯。",
  "Eight bars": "八路条形图",
  "The header shows the unit, light mode and source. The highlighted number is the selected pad. Here 06 is selected, seven pads are active and 08 is unavailable.":
    "顶部显示单位、灯光模式和数据来源。反白编号是焦点，右侧是读数。示例中选中 06，七路有效，08 未接入。",
  "Single-pad graph": "单点曲线",
  "Tap SW1 to cycle through active pads. Zero is valid. N/A is skipped. The graph shows the last 12 seconds.":
    "单击 SW1 在有效测点间循环，跳过 N/A。读数为零的有效测点仍可选。曲线显示最近 12 秒的变化。",
  "Estimated pressure or measured voltage. Double-tap SW1 to switch.":
    "分别表示估算压力和实测电压。双击 SW1 切换。",
  "The pad is active and reads zero.": "测点有效，当前读数为零。",
  "No reading is available for this pad.": "该测点没有可用读数。",
  "The pressure estimate has reached its limit. Switch to mV to see the voltage.":
    "压力估算达到上限。请切换至 mV 查看电压。",
  "Units, zero and N/A": "单位、零值与 N/A",
  "The indicator is the small dot to the right of the OLED. The reader starts in MAP FOC. Tap SW2 to change modes and double-tap it to change the source.":
    "指示灯是 OLED 屏幕右侧的小点。开机默认为 MAP FOC。单击 SW2 切换模式，双击切换来源。",
  "In MAP, the light goes from green through yellow to red as pressure rises. FOC follows the selected pad. AVG averages all active pads. In CMP, FOC checks one pad and MAX checks the highest active reading.":
    "MAP 模式下，随着压力升高，灯光由绿转黄再转红。FOC 跟随焦点测点，AVG 取所有有效测点的平均值。CMP 模式下，FOC 比较焦点测点，MAX 比较有效测点中的最高读数。",
  "With the default 20 kPa threshold, green (OK) is below 18 kPa, yellow (NR) is 18 to below 20 kPa and red (HI) is 20 kPa or higher. Blue (NA) means no valid reading in either mode.":
    "默认阈值为 20 kPa。低于 18 kPa 亮绿灯（OK），达到 18 但低于 20 kPa 亮黄灯（NR），达到或超过 20 kPa 亮红灯（HI）。两种模式下，蓝灯（NA）都表示没有有效读数。",
  "Yellow begins at 90% of the threshold. The indicator uses estimated pressure even when the screen shows mV.":
    "黄灯从阈值的 90% 开始。即使屏幕显示 mV，指示灯仍按估算压力判断。",
  "MAP and CMP light modes": "MAP 映射与 CMP 比较模式",
  "Connect your reader.": "连接读出器。",
  "Use Bluetooth to view and sync readings. The reader’s Wi-Fi hotspot is for settings.":
    "通过蓝牙查看和同步读数，通过读出器的 Wi-Fi 热点调整设置。",
  Bluetooth: "蓝牙",
  "Turn on Bluetooth and open the monitor in a Web Bluetooth browser such as Chrome on Windows or Android. You can stay on your usual Wi-Fi.":
    "打开蓝牙，使用支持 Web Bluetooth 的浏览器访问实时监测页，例如 Windows 或 Android 上的 Chrome。无需连接读出器的热点。",
  "Hold SW2, release, then tap it once. When the screen says Ready or Advertising, select Connect via Bluetooth and choose the name on the screen.":
    "长按 SW2，松开后再单击一次。屏幕显示 Ready 或 Advertising 时，在网页上点“通过蓝牙连接”，选择屏幕上的设备名。",
  "Linked or Connected confirms the connection. Wait for the minute log to sync, then select Disconnect when finished.":
    "显示 Linked 或 Connected 即连接成功。等待分钟记录同步完成，使用结束后点“断开连接”。",
  "Open the live Bluetooth monitor →": "打开蓝牙实时监测 →",
  "Local Wi-Fi": "本地 Wi-Fi",
  "Hold SW2 to see the network name, password and address. The password changes at startup. Read wrapped lines from top to bottom without spaces.":
    "长按 SW2 查看网络名、密码和地址。密码每次开机都会更换。竖屏时若内容换行，请自上而下连读，不加空格。",
  "Join the hotspot and stay connected even if there is no internet access. Open the address on the display, usually http://192.168.4.1/":
    "连接热点。即使系统提示无法访问互联网，也请保持连接。在浏览器输入屏幕上的地址，通常是 http://192.168.4.1/",
  "Select an active pad or tap 重新识别 (Rescan). Set the threshold to a whole number from 1 to 150 kPa and tap 应用 (Apply). Tap SW1 to exit and rejoin your usual network.":
    "选择有效测点或点“重新识别”。输入 1 至 150 之间的整数作为压力阈值（kPa），再点“应用”。单击 SW1 退出，重新连接常用网络。",
  "Without a reader, choose Try a simulated device on the monitor page. A banner identifies simulated readings. The browser stores them separately.":
    "没有读出器时，可在实时监测页试用模拟设备。页面会标明模拟状态，浏览器会单独保存模拟记录。",
  "Record, review and export.": "记录、回看与导出。",
  "The reader saves one entry per full minute while powered, even when the screen rotates, the page closes or Bluetooth disconnects. It holds 40,320 entries, about 28 days.":
    "通电时每满一分钟保存一条记录。转动屏幕、关闭网页或断开蓝牙都不会中断记录。最多可保存 40,320 条，约 28 天。",
  "View session history →": "查看历史记录 →",
  "Connect to the monitor after each startup to set the clock from the browser. If the date cannot be recovered, Clock unset appears with the time since startup.":
    "每次开机后连接一次实时监测页，使用浏览器校时。无法恢复日期的记录会标记为 Clock unset，并显示自开机起的时间。",
  "Log on the Bluetooth screen counts full minutes on the reader. Reconnect to import new entries or resume an interrupted sync. Wait for the final full minute and sync before switching off. Partial minutes are lost. Once full, the reader replaces the oldest 192 entries at a time.":
    "蓝牙页的 Log 显示设备上已完成的分钟数。重新连接会导入新增记录，也可续传中断的同步。关机前等最后一分钟记满并同步，不足一分钟的部分不会保存。存满后每次覆盖最早的 192 条。",
  "Set the clock and sync offline entries": "校时与离线同步",
  "Open Session history in the same browser profile. You can review saved sessions offline. Select View curve, choose a pad and unit, then move the slider or tap the curve to inspect a value.":
    "在原浏览器和用户配置中打开“历史记录”，无需重新连接设备。点“查看曲线”，选择测点和单位，拖动滑块或轻点曲线查看某一时刻的读数。",
  "Minute logs estimate pressure from each minute’s mean voltage. They show trends but cannot recover the live waveform. Bluetooth sessions capture about ten frames per second. Simulated recordings stay in the browser.":
    "分钟记录按每分钟的平均电压估算压力，可查看趋势，无法还原实时波形。蓝牙会话每秒约记录十帧。模拟数据只保存在浏览器中。",
  "Choose a recording and read the curve": "选择记录并查看曲线",
  "Choose ZIP for one session or Download all for the entire archive. Unzip to get one CSV per recording. Back up before clearing site data. A deleted record may not sync again.":
    "点 ZIP 下载单条记录，或点“全部下载”导出所有记录。解压后每条记录对应一个 CSV。清除网站数据前请先备份，删除的记录可能无法再次同步。",
  "minute for minute averages, device for live readings and simulated for generated readings.":
    "minute 为分钟均值，device 为实时读数，simulated 为模拟数据。",
  "The page shows local time. If UTC is missing, seconds_since_boot gives elapsed seconds.":
    "网页显示本地时间。若 UTC 未知，seconds_since_boot 表示自开机起经过的秒数。",
  "Minute index or live frame number. Live numbers wrap around.":
    "分钟序号或实时帧号。实时帧号达到上限后会回绕。",
  "The lowest bit represents 01. A value of 3 means 01 and 02 are active. 255 means all eight.":
    "最低位对应 01。数值 3 表示 01 和 02 有效，255 表示八路均有效。",
  "Voltage at pad 01 in millivolts. The same numbering applies to 02–08.":
    "测点 01 的电压，单位为毫伏。02 至 08 的字段同理。",
  "Estimated pressure at pad 01. Blank means unavailable. Zero is a valid reading.":
    "测点 01 的估算压力。空白表示无读数，零是有效读数。",
  "Export ZIP files and read the CSV columns": "导出 ZIP 并阅读 CSV 字段",
  "Troubleshooting and care.": "故障排查与保养。",
  "If there are no readings, power off and check plug orientation and alignment. Power on, press the last pad for half a second and check each pad. If needed, inspect the wiring with the power off.":
    "没有读数时，断电检查插头方向和对齐情况。通电后按住末端测点约半秒，再逐点检查。必要时断电检查接线。",
  "A steady blue light means there is no valid reading. Press the last connected pad and check the display.":
    "蓝灯常亮表示当前没有可用读数。请按压已接入的最远测点，查看屏幕变化。",
  "No reading or a blue light": "没有读数或指示灯亮蓝色",
  "Look for Ready or Advertising. Disconnect other phones or tabs and check Bluetooth permissions.":
    "确认显示 Ready 或 Advertising。断开其他手机或标签页的连接，并检查蓝牙权限。",
  "Check the latest password, stay on the hotspot and use the HTTP address shown on the display.":
    "检查本次开机的密码，保持热点连接，并使用屏幕上的 HTTP 地址。",
  "Missing log": "记录缺失",
  "Use the original browser profile. Check the Log count, wait a full minute and sync again.":
    "使用原浏览器配置，核对 Log 计数。等满一分钟再同步。",
  "Connection or sync problems": "无法连接或缺少记录",
  "Disconnect power first. Hold the rigid plug, align both outer pins and insert straight. Stop and realign if the plug resists. To unplug, pull the plug itself.":
    "先断电。握住硬质接头，对准两侧最外端的针脚后平直插入。遇到阻力时停下重新对齐。拔出时握住接头本身。",
  "With power off, wipe with a dry soft cloth. Store the strip flat. Avoid sharp bends, crushed leads and pointed tools.":
    "断电后用柔软的干布擦拭。传感条平放收纳，避免急弯、挤压引线或接触尖锐工具。",
  "Plug orientation, cleaning and storage": "插拔、清洁与收纳",
  "The ESP32-S3 reader has a 128 × 64 monochrome OLED and a USB-C port for power or a computer connection. The enclosure measures approximately 63 × 40 × 17.5 mm. Each short-tail FSR402 pad has its own 6.8 kΩ pull-down resistor in the reader.":
    "读出器采用 ESP32-S3 和 128 × 64 单色 OLED，USB-C 用于供电或连接电脑。外壳标称尺寸为 63 × 40 × 17.5 mm。八个短尾 FSR402 测点在读出器内各有独立的 6.8 kΩ 下拉电阻。",
  "Power off first. With the screen facing you, USB-C at the top and the 10-pin socket on the right, J1.01 is nearest USB-C. Check the pin 1 marking. Wire colours and the back of the plug can be misleading.":
    "先断电。屏幕朝向自己、USB-C 朝上、10 针插座在右侧时，J1.01 最靠近 USB-C。请核对 1 脚标记，勿凭线色或插头背面判断极性。",
  "Shared 3.3 V supply for all eight pads.": "八个测点共用的 3.3 V 电源。",
  "Ground on the reader, unconnected on the strip.": "读出器端接地，传感条端悬空。",
  "Pads 01–08 connect to GPIO 1, 2, 4, 5, 6, 7, 9 and 8, in that order.":
    "测点 01 至 08 依次对应 GPIO 1、2、4、5、6、7、9、8。",
  "Specifications and pinout": "规格与引脚定义",
  "Download manuals ↓": "下载手册 ↓",
  "Download user manuals.": "下载用户手册。",
  "Version 0.2 · 16 pages": "版本 0.2 · 16 页",
  "ISO B5 (176 × 250 mm)": "ISO B5（176 × 250 mm）",
  "No password needed to open or print. Editing is restricted.": "无需密码即可阅读和打印，文件已限制编辑。",
  "English · Color": "英文彩色版",
  "Download English · Color (B5 PDF)": "下载英文彩色版（B5 PDF）",
  "English · Black & white": "英文黑白版",
  "Download English · Black & white (B5 PDF)": "下载英文黑白版（B5 PDF）",
  "Chinese · Color": "中文彩色版",
  "Download Chinese · Color (B5 PDF)": "下载中文彩色版（B5 PDF）",
  "Chinese · Black & white": "中文黑白版",
  "Download Chinese · Black & white (B5 PDF)": "下载中文黑白版（B5 PDF）",
});

Object.assign(translations, {
  "Ankle profile": "脚踝侧面",
  "The calf straps sit above the narrowest part of the ankle. The reader sits between them, clear of the heel cup.": "两条小腿绑带位于脚踝收窄处上方。读出器固定在两条绑带之间，避开后跟托。",
  "Side view of the tapered ankle and heel cup": "支具踝部收窄与后跟托的侧视图",
  "Instep": "脚背特写",
  "The third strap crosses the curved instep guard. Leave it in place and keep the sensor strip at calf level.": "第三条绑带斜跨脚背弧形护板。保持绑带原位，传感条在小腿处横卷。",
  "Diagonal strap over the vented instep guard": "斜跨脚背透气护板的绑带",
  "Brace mounting": "支具安装",
  "Mount the reader on the side.": "将读出器装在支具侧面。",
  "Empty bench model only. The cradle, opening and bend radius are illustrative. Do not wear, cut or drill the brace.": "仅供未穿戴的台架模型演示。侧托、开口与弯曲半径均为示意。请勿穿戴、切割或钻孔。",
  "Check all eight pads": "检查八个测点",
  "Power via USB-C. Hold 08 for half a second, then check each pad separately. Unplug before removal. Use the same liner configuration for both runs.": "通过 USB-C 供电，按住 08 约半秒，再逐点检查。拆卸前先断电。前后两次对比须保持相同的内衬覆盖状态。",
  "Brace Fitting Guide ↗": "踝足支具安装指南 ↗",
  "All editions →": "全部版本 →",
  "Strip length preview.": "条带长度预览。",
  "This simulation is separate from the full-length assembly above.": "这里单独模拟条带长度。上方的支具安装使用完整八点条带。",
  "Side mount": "侧面安装",
  "Place the reader in a removable cradle between the calf straps. Face the display out with USB-C up. Leave all three straps in place.": "用可拆侧托将读出器固定在两条小腿绑带之间。屏幕朝外，USB-C 朝上，三条绑带均保持原位。",
  "Reader between the calf straps": "读出器位于两条小腿绑带之间",
  "Cradle": "侧托",
  "Check that the cradle stays steady and leaves both buttons and ports clear. Align J1 with an existing opening that clears the 25.4 mm strip and rigid plug.": "检查侧托是否稳固，按键与两处接口能否正常使用。将 J1 对准原有侧口，确认 25.4 mm 宽的条带与硬插头都有足够空间。",
  "Removable cradle clear of both straps": "避开两条绑带的可拆侧托",
  "Direct plug": "十针直插",
  "Unplug USB-C. Feed the original plug out through the opening. Align both ends and push it straight into J1. If it cannot reach, stop. Never add an extension lead.": "拔掉 USB-C 线。将原装硬插头从侧口送出，对齐两端针脚，平直插入 J1。距离不足时停止试配，不加延长线。",
  "Original ten-pin plug seated directly in J1": "原装十针插头直接插入 J1",
  "Open arc": "横向卷放",
  "Curve the original strip horizontally from 01 to 08. Leave a gap at the end. Keep the film smooth and the plug free of tension. The brace is hidden here.": "从 01 至 08 沿同一高度将原装条带横向卷成开口弧。末端留空，薄膜保持平顺，插头不受拉力。此图隐藏了支具。",
  "The full strip forms an open arc": "完整传感条横卷成开口弧",
  "A · Liner surface": "A · 内衬表面",
  "Primary fit. Follow the inner face of the liner without twists or overlap. Secure only clear edges with removable bench tabs. Note the locations of 03 and 04.": "主方案。沿内衬表面横向卷放，避免扭转和重叠。用可移除的台架定位片轻扣无测点的边缘。记录 03、04 的位置。",
  "Eight pads on the inner surface of the liner": "八个测点沿内衬表面横向排列",
  "B · Inside sleeve": "B · 内衬夹层",
  "Keep the same side mount. If an existing sleeve opens on the J1 side, lift the inner layer, curve the strip horizontally inside it and lay the cover flat. Keep the plug outside.": "侧装位置不变。若内衬自带夹层且入口与 J1 同侧，掀开内层，将条带横向卷入夹层再平铺覆盖。硬插头留在外侧。",
  "The same strip covered by the inner layer": "同一条带横卷在内衬夹层中"
});

(() => {
  const controls = document.querySelectorAll(".mount-options button");
  controls.forEach(button => button.addEventListener("click", () => {
    controls.forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
      document.getElementById(option.getAttribute("aria-controls")).hidden = option !== button;
    });
  }));
  const pdf = document.querySelector("#fit-pdf");
  function syncGuide() {
    const code = document.documentElement.lang === "zh-CN" ? "ZH" : "EN";
    pdf.href = "assets/manuals/v0.2/PerfuBand-FG-" + code + "-Color-A5.pdf?v=contour5";
  }
  new MutationObserver(syncGuide).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  syncGuide();
})();

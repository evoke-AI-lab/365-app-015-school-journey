(()=>{"use strict";
const icons={"ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","ArrowDown":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","ArrowUpRight":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","ArrowUpDown":"<path d=\"m21 16-4 4-4-4\"/><path d=\"M17 20V4\"/><path d=\"m3 8 4-4 4 4\"/><path d=\"M7 4v16\"/>","CircleCheck":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","Lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>","Utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>","Play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","GraduationCap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","Calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","FolderOpen":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>","FileDown":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","Repeat2":"<path d=\"m2 9 3-3 3 3\"/><path d=\"M13 18H7a2 2 0 0 1-2-2V6\"/><path d=\"m22 15-3 3-3-3\"/><path d=\"M11 6h6a2 2 0 0 1 2 2v10\"/>","MapPin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","Pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","Link":"<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>","Network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>","ImageDown":"<path d=\"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21\"/><path d=\"m14 19 3 3v-5.5\"/><path d=\"m17 22 3-3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>","Users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","Shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>","PenLine":"<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/>","Hand":"<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"/><path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","Copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","Download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","ExternalLink":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","SlidersHorizontal":"<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>","CloudRain":"<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","Accessibility":"<circle cx=\"16\" cy=\"4\" r=\"1\"/><path d=\"m18 19 1-7-6 1\"/><path d=\"m5 8 3-3 5.5 3-2.36 3.5\"/><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"/><path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"/>","Footprints":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","BadgeCheck":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>","MoveRight":"<path d=\"M18 8L22 12L18 16\"/><path d=\"M2 12H22\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","School":"<path d=\"M14 22v-4a2 2 0 1 0-4 0v4\"/><path d=\"m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10\"/><path d=\"M18 5v17\"/><path d=\"m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6\"/><path d=\"M6 5v17\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>","Sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","UserRound":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","Heart":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>","Trophy":"<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/>","ListFilter":"<path d=\"M3 6h18\"/><path d=\"M7 12h10\"/><path d=\"M10 18h4\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","Target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","MessageCircle":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>","Clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","FlaskConical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","BookOpenCheck":"<path d=\"M12 21V7\"/><path d=\"m16 12 2 2 4-4\"/><path d=\"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3\"/>","Share2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","ChartColumn":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","FileText":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","NotebookTabs":"<path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M15 2v20\"/><path d=\"M15 7h5\"/><path d=\"M15 12h5\"/><path d=\"M15 17h5\"/>","MessageSquare":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","Send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","RefreshCw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","Ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","Search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","NotepadText":"<path d=\"M8 2v4\"/><path d=\"M12 2v4\"/><path d=\"M16 2v4\"/><rect width=\"16\" height=\"18\" x=\"4\" y=\"4\" rx=\"2\"/><path d=\"M8 10h6\"/><path d=\"M8 14h8\"/><path d=\"M8 18h5\"/>","TriangleAlert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","House":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","TrainFront":"<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","Shapes":"<path d=\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\"/>","TabletSmartphone":"<rect width=\"10\" height=\"14\" x=\"3\" y=\"8\" rx=\"2\"/><path d=\"M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4\"/><path d=\"M8 18h.01\"/>","BadgeHelp":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><line x1=\"12\" x2=\"12.01\" y1=\"17\" y2=\"17\"/>","List":"<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>","Megaphone":"<path d=\"m3 11 18-5v12L3 14v-3z\"/><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","Calculator":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"/><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"/><path d=\"M16 10h.01\"/><path d=\"M12 10h.01\"/><path d=\"M8 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M8 14h.01\"/><path d=\"M12 18h.01\"/><path d=\"M8 18h.01\"/>","ArrowLeftRight":"<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>","Volume2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","Mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/>","EyeOff":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","Undo2":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>","Dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Minus":"<path d=\"M5 12h14\"/>","Maximize2":"<polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" x2=\"14\" y1=\"3\" y2=\"10\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>","Move":"<path d=\"M12 2v20\"/><path d=\"m15 19-3 3-3-3\"/><path d=\"m19 9 3 3-3 3\"/><path d=\"M2 12h20\"/><path d=\"m5 9-3 3 3 3\"/><path d=\"m9 5 3-3 3 3\"/>","Armchair":"<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","Shrink":"<path d=\"m15 15 6 6m-6-6v4.8m0-4.8h4.8\"/><path d=\"M9 19.8V15m0 0H4.2M9 15l-6 6\"/><path d=\"M15 4.2V9m0 0h4.8M15 9l6-6\"/><path d=\"M9 4.2V9m0 0H4.2M9 9 3 3\"/>","Expand":"<path d=\"m21 21-6-6m6 6v-4.8m0 4.8h-4.8\"/><path d=\"M3 16.2V21m0 0h4.8M3 21l6-6\"/><path d=\"M21 7.8V3m0 0h-4.8M21 3l-6 6\"/><path d=\"M3 7.8V3m0 0h4.8M3 3l6 6\"/>","CirclePlus":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12h8\"/><path d=\"M12 8v8\"/>","UserRoundPlus":"<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M19 16v6\"/><path d=\"M22 19h-6\"/>","PanelTop":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/>","UserRoundCheck":"<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"m16 19 2 2 4-4\"/>","SwitchCamera":"<path d=\"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5\"/><path d=\"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m18 22-3-3 3-3\"/><path d=\"m6 2 3 3-3 3\"/>","Waypoints":"<circle cx=\"12\" cy=\"4.5\" r=\"2.5\"/><path d=\"m10.2 6.3-3.9 3.9\"/><circle cx=\"4.5\" cy=\"12\" r=\"2.5\"/><path d=\"M7 12h10\"/><circle cx=\"19.5\" cy=\"12\" r=\"2.5\"/><path d=\"m13.8 17.7 3.9-3.9\"/><circle cx=\"12\" cy=\"19.5\" r=\"2.5\"/>","ZoomIn":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","ZoomOut":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","HousePlus":"<path d=\"M13.22 2.416a2 2 0 0 0-2.511.057l-7 5.999A2 2 0 0 0 3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7.354\"/><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M15 6h6\"/><path d=\"M18 3v6\"/>","Save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","AudioLines":"<path d=\"M2 10v3\"/><path d=\"M6 6v11\"/><path d=\"M10 3v18\"/><path d=\"M14 8v7\"/><path d=\"M18 5v13\"/><path d=\"M22 10v3\"/>","MessageCircleQuestion":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","CircleX":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","CornerDownRight":"<polyline points=\"15 10 20 15 15 20\"/><path d=\"M4 4v7a4 4 0 0 0 4 4h12\"/>","ArrowDownRight":"<path d=\"m7 7 10 10\"/><path d=\"M17 7v10H7\"/>","SendToBack":"<rect x=\"14\" y=\"14\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"2\" y=\"2\" width=\"8\" height=\"8\" rx=\"2\"/><path d=\"M7 14v1a2 2 0 0 0 2 2h1\"/><path d=\"M14 7h1a2 2 0 0 1 2 2v1\"/>","BringToFront":"<rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"2\"/><path d=\"M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2\"/><path d=\"M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2\"/>","Brush":"<path d=\"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08\"/><path d=\"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z\"/>","Palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>","Eraser":"<path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\"/><path d=\"M22 21H7\"/><path d=\"m5 11 9 9\"/>","Redo2":"<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\"/>","Trash2":"<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>","Sticker":"<path d=\"M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z\"/><path d=\"M14 3v4a2 2 0 0 0 2 2h4\"/><path d=\"M8 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M10 16s.8 1 2 1c1.3 0 2-1 2-1\"/>","ImagePlus":"<path d=\"M16 5h6\"/><path d=\"M19 2v6\"/><path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>","Images":"<path d=\"M18 22H4a2 2 0 0 1-2-2V6\"/><path d=\"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/><rect width=\"16\" height=\"16\" x=\"6\" y=\"2\" rx=\"2\"/>","Upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>","RotateCw":"<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/>","Grid2x2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","Link2":"<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>","Unlink":"<path d=\"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71\"/><path d=\"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71\"/><line x1=\"8\" x2=\"8\" y1=\"2\" y2=\"5\"/><line x1=\"2\" x2=\"5\" y1=\"8\" y2=\"8\"/><line x1=\"16\" x2=\"16\" y1=\"19\" y2=\"22\"/><line x1=\"19\" x2=\"22\" y1=\"16\" y2=\"16\"/>","Square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>","Scan":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/>","Smile":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>","LockKeyhole":"<circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/>","ChevronsDown":"<path d=\"m7 6 5 5 5-5\"/><path d=\"m7 13 5 5 5-5\"/>","ChevronUp":"<path d=\"m18 15-6-6-6 6\"/>"};
const refs={"schools":["教育局｜學校位置及資料","https://data.gov.hk/tc-data/dataset/hk-edb-schinfo-school-location-and-information"],"network":["地政總署｜三維行人道路網","https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-3d-pedestrian-network"]};
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s))
const esc = (x) =>
  String(x ?? '').replace(
    /[&<>'"]/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[k],
  )
const logo =
  '<svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor" transform="rotate(45 16 16)"><rect x="5" y="5" width="10" height="10" rx="2"/><rect x="17" y="5" width="10" height="10" rx="2" opacity=".64"/><rect x="5" y="17" width="10" height="10" rx="2" opacity=".81"/><rect x="17" y="17" width="10" height="10" rx="2"/></g></svg>'
const ic = (n, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n] ?? ''}</svg>`
const btn = (a, s, attr = '', cls = '') =>
  `<button type="button" class="${cls}" data-key="${a}" ${attr}>${s}</button>`
const act = (a, s, attr = '') => btn(a, s, attr, 'action')
const hideBtn = () => btn('close', ic('X'), 'aria-label="關閉"', 'x')
function onKey(actions, root = document) {
  root.addEventListener('click', (ev) => {
    const b = ev.target.closest?.('button[data-key]')
    if (!b || !root.contains(b) || b.disabled) return
    const [id, ...xs] = b.dataset.key.split(' ')
    if (Object.hasOwn(actions, id)) actions[id](xs.join(' '), b, ev)
  })
}
function saveBlob(blob, name) {
  const u = URL.createObjectURL(blob),
    a = document.createElement('a')
  a.href = u
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 60000)
}
function pop(title, body, cls = '') {
  const dialog = document.createElement('dialog')
  dialog.setAttribute('aria-label', title)
  dialog.className = cls
  dialog.innerHTML = `<div class="sheet"><div class="sheetHead"><h2>${title}</h2>${hideBtn()}</div>${body}</div>`
  document.body.append(dialog)
  const was = document.activeElement
  dialog.addEventListener('close', () => {
    dialog.remove()
    if (was?.isConnected) was.focus({ preventScroll: true })
  })
  onKey({ close: () => dialog.close() }, dialog)
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  dialog.showModal()
  return dialog
}
const mainLink = (url, text) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ${ic('ArrowUpRight', 15)}</a>`
const face = (n, cl = '') =>
  `<span class="face ${cl}" style="--fx:${((n % 4) * 100) / 3}%;--fy:${Math.floor((n % 12) / 4) * 50}%;${n >= 12 ? 'background-image:var(--extra)' : ''}" role="img" aria-label="${people[n].name}"></span>`
const brand = (n = '', s = '') =>
  `<span class="brand">${logo}<strong>DD365</strong>${n ? `<i>/</i> <b>${n}</b>` : ''}${s ? `<em>${s}</em>` : ''}</span>`
const fm = '-apple-system,BlinkMacSystemFont,"PingFang HK","Noto Sans CJK TC","Microsoft JhengHei",sans-serif'

;
// This is a small fictional neighbourhood, not a graph extracted from HK data.
// Each walk is bidirectional. Geometry is an illustration; lengths are separate sample inputs.
const pts = {
  M: [103, 339],
  H: [129, 543],
  J: [273, 339],
  K: [104, 97],
  L: [301, 97],
  R: [504, 97],
  U: [504, 277],
  X: [273, 543],
  Y: [504, 543],
  A: [651, 198],
  B: [699, 463],
}
const paths = [
  ['M', 'J', 98, 5, '站口有蓋通道'],
  ['M', 'K', 153, 55, '街市外圍'],
  ['K', 'L', 117, 17, '商場走廊'],
  ['J', 'L', 150, 0, '商場內街', '', [[273, 97]]],
  ['L', 'R', 118, 0, '有蓋天橋', 'lift'],
  ['R', 'U', 114, 28, '圖書館旁'],
  ['R', 'A', 120, 12, '北面簷篷', '', [[651, 97]]],
  ['J', 'U', 153, 90, '樓梯天橋', 'stairs', [[273, 277]]],
  ['U', 'A', 125, 57, '北面斜路', '', [[651, 277]]],
  ['J', 'X', 140, 18, '屋邨平台'],
  ['H', 'X', 77, 42, '屋邨門前'],
  ['X', 'Y', 137, 105, '地面交通燈', 'light'],
  ['U', 'Y', 182, 9, '體育館走廊'],
  ['Y', 'B', 141, 43, '球場外圍', '', [[699, 543]]],
].map(([a, b, m, wet, name, kind = '', p = []], id) => ({
  a,
  b,
  m,
  wet,
  name,
  kind,
  id,
  coordinates: [pts[a], ...p, pts[b]],
  stairs: kind === 'stairs' ? 44 : 0,
  extra: kind === 'lift' ? 80 : kind === 'light' ? 35 : kind === 'stairs' ? 44 : 0,
}))
const hubs = { M: '港鐵站口', H: '屋邨門口' }
const gates = { A: '甲校', B: '乙校' }
function edgePath(e) {
  return 'M' + e.coordinates.map((pair) => pair.join(',')).join(' L')
}
function seconds(s) {
  if (s < 60) return s + ' 秒'
  return Math.floor(s / 60) + ' 分' + (s % 60 ? ' ' + (s % 60) + ' 秒' : '')
}
function pathSearch(start, end, opts) {
  if (!Object.hasOwn(hubs, start) || !Object.hasOwn(gates, end)) throw new RangeError('起點或終點無效')
  const all = []
  const visit = (at, edges, ids) => {
    if (at === end) {
      const total = (k) => edges.reduce((v, e) => v + e[k], 0)
      const m = total('m'),
        extra = total('extra') + (opts.delay && edges.some((e) => e.kind === 'light') ? 45 : 0)
      all.push({ edges, ids, m, wet: total('wet'), stairs: total('stairs'), seconds: m + extra, extra })
      return
    }
    // Neither school gate is a public shortcut.
    if (Object.hasOwn(gates, at)) return
    for (const e of paths) {
      if ((opts.noSteps && e.kind === 'stairs') || (opts.out && e.kind === 'lift')) continue
      const next = e.a === at ? e.b : e.b === at ? e.a : ''
      if (!next || ids.includes(next)) continue
      visit(next, edges.concat(e), ids.concat(next))
    }
  }
  visit(start, [], [start])
  const shortest = Math.min(...all.map((w) => w.seconds))
  const routes = all.filter((w) => !opts.rain || w.seconds <= shortest + 180)
  routes.sort((a, b) => (opts.rain ? a.wet - b.wet : 0) || a.seconds - b.seconds || a.wet - b.wet || a.m - b.m)
  if (!routes.length) return null
  return { ...routes[0], shortest, alternatives: all.length }
}
function compareWalk(opts) {
  const A = pathSearch(opts.start, 'A', opts),
    B = pathSearch(opts.start, 'B', opts)
  const diff = A.seconds - B.seconds
  return {
    A,
    B,
    diff,
    faster: diff === 0 ? '' : diff < 0 ? 'A' : 'B',
    drier: A.wet === B.wet ? '' : A.wet < B.wet ? 'A' : 'B',
  }
}

;
// Hand-built SVG neighbourhood. Use the same art and path geometry for the field sheet.
function neighbourhood(opts, result) {
  const { A, B } = result
  const aColour = '#007e70',
    bColour = '#a44018'
  function group(x, y, contents, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">${contents}</g>`
  }
  const r = (x, y, w, h, c, radius = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${c}"/>`
  const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
  const line = (d, color = '#b6c8c4', width = 3, attr = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
  const text = (x, y, s, color = '#233c47', font = 22) =>
    `<text x="${x}" y="${y}" font-size="${font}" text-anchor="middle" font-weight="770" fill="${color}">${s}</text>`
  const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
  function tree(x, y, z = 1) {
    return group(
      x,
      y,
      `<ellipse cx="3" cy="5" rx="11" ry="6" fill="#8cb496" opacity=".52"/>${r(-2, -16, 4, 24, '#96724a')}${c(1, -15, 13, '#508c71')}${c(-3, -18, 11, '#79b77d')}${c(-6, -23, 5, '#a1cd8a')}`,
      z,
    )
  }
  function block(
    x,
    y,
    w,
    h,
    cols,
    rows,
    base = '#e8d6b2',
    top = '#fff1cf',
    side = '#c9ad89',
    windows = '#5b8990',
  ) {
    return group(
      x,
      y,
      `<path d="M-4 ${h}h${w + 6}l20 -13h-6l18 9 -17 13H8Z" fill="#739097" opacity=".18"/>
   ${r(0, 0, w, h, base, 1)}
   <path d="M0 0h${w}l15 -11H15Z" fill="${top}"/>
   <path d="M${w} 0l15 -11v${h}l-15 11Z" fill="${side}"/>
   <path d="M6 -2h${w - 9}l9 -6h${8 - w}Z" fill="${base}" opacity=".77"/>
   ${repeat(rows, (i) => repeat(cols, (j) => r(5 + (j * (w - 6)) / cols, 5 + (i * (h - 5)) / rows, (w - 6) / cols - 4, (h - 5) / rows - 6, windows, 1)))}
   ${r(0, h - 3, w, 3, side)}
   `,
    )
  }
  function campus(x, y, fill, cl) {
    return group(
      x,
      y,
      block(2, 12, 80, 62, 4, 3, fill, '#fffbef', '#d19762', '#65959c') +
        block(41, 25, 65, 57, 4, 3, '#fff4d5', '#fff', '#dab985', '#7096a0') +
        r(52, 49, 35, 34, fill) +
        r(59, 63, 21, 19, '#375e68') +
        r(68, 64, 2, 18, '#eef5e1') +
        r(53, 7, 3, 29, '#6b745a') +
        `<path d="M56 7l24 5 -24 10Z" fill="${cl}"/>` +
        tree(114, 85, 0.94) +
        tree(100, 89, 0.73) +
        tree(13, 89, 0.9),
    )
  }
  function vehicle(x, y, col, scale = 1) {
    return group(
      x,
      y,
      `${r(3, 4, 30, 72, '#667782', 7)}${r(0, 0, 30, 72, col, 7)}${r(4, 6, 22, 12, '#385664', 3)}${r(4, 55, 22, 8, '#385664', 3)}${r(6, 21, 18, 30, '#fff6dc', 3)}${r(3, 66, 7, 3, '#fff9c1', 3)}${r(19, 66, 7, 3, '#fff9c1', 3)}`,
      scale,
    )
  }
  const net = paths.map((e) => line(edgePath(e), '#d0cdc0', 24) + line(edgePath(e), '#fffdfa', 19)).join('')
  function route(w, ink, other) {
    const tracks = w.edges.map((e) => {
      const common = other.edges.some((k) => e.id === k.id)
      const dash = common && w === B
      return (
        line(edgePath(e), ink, common ? 12 : 10, dash ? 'stroke-dasharray="10 20"' : '') +
        (!common ? line(edgePath(e), 'white', 2.5, 'class="march" stroke-dasharray="3 15"') : '')
      )
    })
    return tracks.join('')
  }
  function label(x, y, title, L, active = true, bg = '#213f4b', font = 23) {
    return group(
      x,
      y,
      r(-L / 2, -21, L, 42, active ? bg : '#fcf9ed', 15) + text(0, 8, title, active ? 'white' : '#445856', font),
    )
  }
  function pin(pt, cl, fg = '#fff') {
    const [x, y] = pts[pt]
    return c(x, y, 16, fg) + c(x, y, 12, cl) + c(x, y, 5, fg)
  }
  const start = opts.start,
    closed = opts.out || opts.noSteps
  const bg = `
 <rect width="850" height="616" fill="#ebeddf"/>
 <g fill="none" stroke="#fff" stroke-width="17">
 <path d="M0 16H310 M0 388H253M0 606L46 561V-5M565 0V307H848M581 616V356H855M775 616L851 545"/>
 <path d="M0 232H243 M177 600V520M185 346V29M840 70H540M827 218H502M498 383H596M602 332H850" stroke-width="10"/>
 </g>
 ${r(333, 0, 124, 616, '#fbfcf2')}
 ${r(344, 0, 102, 616, '#9ca8ab')}
 ${r(391, 0, 8, 616, '#c7d9b0')}
 ${line('M349 0V616 M441 0V616', '#ffd681', 3)}
 ${line('M369 0V616 M422 0V616', '#eef2ed', 2, 'stroke-dasharray="10 12"')}
 ${r(344, 521, 102, 45, '#7c919d')}
 ${repeat(12, (i) => r(346 + i * 8.4, 523, 4.2, 41, '#f6f7e9'))}
 ${vehicle(354, 375, '#cf5231', 1.03)}${vehicle(407, 154, '#348479', 0.8)}${vehicle(410, 468, '#edd466', 0.56)}${vehicle(353, 19, '#e8ac37', 0.56)}
 ${r(580, 358, 219, 88, '#d0dfb0', 18)}
 ${r(596, 367, 92, 67, '#83b78d', 11)}
 <g fill="none" stroke="#f4f5cd" stroke-width="1.8"><rect x="602" y="373" width="80" height="55" rx="4"/><circle cx="642" cy="400" r="11"/><path d="M642 373V428M602 390h10v20h-10M682 390h-10v20h10"/></g>
 ${r(123, 121, 119, 122, '#d1ddbd', 17)}
 ${block(126, 150, 83, 63, 5, 3, '#ebcfc6', '#f9e9cf', '#d8ad95', '#658195')}
 ${block(161, 187, 61, 49, 3, 2, '#fff2d5', '#fffeee', '#cdb7a5')}
 ${block(32, 164, 37, 77, 2, 5, '#d3e1df', '#f6fbf5', '#abc4bf')}
 ${block(138, 47, 70, 31, 4, 2)}
 ${block(41, 421, 63, 86, 4, 5, '#d3e0d8', '#fdfbf2', '#b6c1ba')}
 ${block(114, 449, 49, 51, 3, 3, '#f7e2c8', '#fff8f3', '#d2b698')}
 ${block(35, 466, 49, 49, 3, 3, '#e8cba3', '#fff8f3', '#ceaf8e')}
 ${block(542, 418, 73, 60, 4, 3, '#f4d4b4', '#fff6d3', '#d5b480')}
 ${block(530, 149, 46, 62, 3, 3, '#d4dcde', '#fffef6', '#b6babb')}
 ${campus(685, 130, '#ffc453', aColour)}
 ${campus(702, 362, '#ffaa6b', bColour)}
 ${[
   [281, 192],
   [248, 142],
   [123, 240],
   [74, 311],
   [28, 309],
   [102, 417],
   [196, 494],
   [301, 509],
   [245, 576],
   [77, 553],
   [248, 264],
   [308, 55],
   [479, 37],
   [541, 76],
   [635, 72],
   [761, 77],
   [797, 76],
   [681, 218],
   [811, 277],
   [531, 344],
   [672, 427],
   [635, 459],
   [765, 517],
   [803, 547],
   [780, 559],
   [528, 495],
   [563, 519],
   [301, 409],
   [73, 65],
   [43, 64],
   [215, 222],
   [806, 334],
 ]
   .map(([x, y], i) => tree(x, y, 0.8 + (i % 3) * 0.18))
   .join('')}
 ${net}
 ${r(311, 88, 163, 29, '#859f9d', 5)}${r(311, 80, 163, 27, '#d8efeb', 5)}
 ${repeat(11, (i) => r(319 + i * 14, 80, 3, 27, '#91bdbc'))}
 ${r(326, 266, 137, 35, '#738990', 2)}${r(326, 260, 137, 32, '#fff4df', 2)}
 ${repeat(8, (i) => r(292 + i * 5.4, 263, 3, 28, '#9a9e94'))}${repeat(8, (i) => r(451 + i * 5.4, 263, 3, 28, '#9a9e94'))}
 `
  return `<svg class="town" viewBox="0 0 850 616" width="850" height="616" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${hubs[start]}前往甲、乙兩校的虛構街區圖。綠線代表甲校路線，橙線代表乙校路線。">
 <title>${hubs[start]}到甲校和乙校 · 虛構示意圖</title>
 ${bg}
 ${route(A, aColour, B)}${route(B, bColour, A)}
 ${['J', 'R', 'U', 'L', 'X', 'Y', 'K'].map((pt) => c(...pts[pt], 5, '#fefefe')).join('')}
 ${pin('M', start === 'M' ? '#203941' : '#939d95')}${pin('H', start === 'H' ? '#203941' : '#939d95')}
 ${pin('A', aColour)}${pin('B', bColour)}
 ${label(115, 291, '港鐵站口', 145, start === 'M', '#213c46', 26)}
 ${label(129, 585, '屋邨門口', 145, start === 'H', '#213c46', 26)}
 ${label(589, 135, '甲校', 97, true, aColour, 28)}
 ${label(777, 489, '乙校', 97, true, bColour, 28)}
 ${label(392, 47, opts.out ? '升降機停用' : '升降機', opts.out ? 171 : 125, !!opts.out, '#ba4529', 24)}
 ${label(394, 228, opts.noSteps ? '避開樓梯' : '44 級', 122, !!opts.noSteps, '#96351d', 24)}
 ${label(393, 594, opts.delay ? '等燈 80 秒' : '等燈 35 秒', 146, false, '', 22)}
 ${
   closed
     ? [
         [97, opts.out],
         [277, opts.noSteps],
       ]
         .map(([y, enabled]) => (enabled ? c(395, y, 17, '#be4424') + r(383, y - 3, 24, 6, '#fff', 2) : ''))
         .join('')
     : ''
 }
 ${group(818, 25, '<path d="M-10 21L0 -10 10 21 0 15Z" fill="#577478"/>' + text(0, 43, 'N', '#577478', 16))}
 </svg>`
}

;
const initWalk = () => ({ start: 'M', rain: false, noSteps: false, out: false, delay: false })
const walk = initWalk()
const switcher = (key, title, extra = '', icon = '') =>
  btn(
    'flag ' + key,
    `<span>${icon ? ic(icon, 19) : ''}<span>${title}${extra ? '<small>' + extra + '</small>' : ''}</span></span><i aria-hidden="true"></i>`,
    'role="switch" aria-checked="' + walk[key] + '"',
    'toggle',
  )
function finding(w, result) {
  const { diff, A, B, faster, drier } = result
  const other = compareWalk({ ...w, delay: !w.delay })
  const base = `${diff ? '前往' + gates[faster] + '快 ' + seconds(Math.abs(diff)) : '兩校需時相同'}`
  let why = ''
  if (w.rain)
    why =
      '選擇「減少淋雨」後，' +
      (drier
        ? '前往' + gates[drier] + '的路線少了 ' + Math.abs(A.wet - B.wet) + ' 米露天路段。'
        : '兩條路線的露天距離相同。')
  else if (w.out && w.noSteps)
    why = w.start === 'M' ? '兩條路線都要繞到交通燈處才能過馬路。' : '兩條路線都須經過交通燈，前往北面校門要多走一段路。'
  else if (other.faster !== faster)
    why = w.delay ? '多等一輪交通燈後，較快到達的校門也改變了。' : '如果多等一輪交通燈，結果會逆轉嗎？'
  else if (w.start === 'H') why = '從屋邨門口出發，經交通燈便可直達乙校。'
  else if (!w.noSteps) why = '前往甲校要走 44 級樓梯。選擇「避開樓梯」後，答案會改變嗎？'
  else why = '試換一個起點，再比較前往兩校所需的時間。'
  return `<div class="finding" aria-live="polite"><div><span class="lead">${base}</span><p>${why}</p></div>${ic('Route', 30)}</div>`
}
function roadNames(path) {
  return path.edges.map((e) => e.name).join(' → ')
}
function detailsFor(g, result) {
  const q = result[g],
    label = gates[g]
  const notes = q.edges
    .map(
      (e) =>
        `<li><span>${e.name}${e.kind === 'lift' ? ' · 預留 80 秒' : e.kind === 'stairs' ? ' · 加 44 秒' : e.kind === 'light' ? ' · 等燈 ' + (walk.delay ? 80 : 35) + ' 秒' : ''}</span><span>${e.m} 米</span></li>`,
    )
    .join('')
  return `<details class="walkLegs"><summary><span class="dot ${g}">${label}</span>${q.m} 米　露天 ${q.wet} 米　${q.stairs ? q.stairs + ' 級樓梯' : '避開樓梯'}${ic('ChevronDown', 17)}</summary><ol>${notes}</ol></details>`
}
function renderWalk(backTo = '') {
  const w = walk,
    res = compareWalk(w)
  const switchButtons =
    switcher('noSteps', '避開樓梯', '', 'Footprints') + switcher('rain', '減少淋雨', '', 'CloudRain')
  const times = ['A', 'B']
    .map((g) => {
      const r = res[g]
      return `<article class="school ${g}"><b><i></i>${gates[g]}</b><strong>${Math.floor(r.seconds / 60)}<small> 分</small> ${r.seconds % 60 ? String(r.seconds % 60).padStart(2, 0) + '<small> 秒</small>' : ''}</strong>
  <p>步行 ${r.m} 米 · ${r.stairs ? r.stairs + ' 級' : '無樓梯'}</p>
  <p>${ic('CloudRain', 16)} 露天 ${r.wet} 米</p></article>`
    })
    .join('')
  $('#root').innerHTML =
    `<header class="bar"><div class="wrap">${brand('015', '家校篇 · 試玩版')}<div class="buttonRow">${btn('model', ic('Info') + '<span class="btnLabel">計算方法</span>', 'aria-label="計算方法及使用限制"')}${act('field', ic('FileDown') + '試路紙')}</div></div></header>
 <main class="wrap">
 <div class="headline"><div><h1>上學路線</h1><p>前往哪個校門較快？</p></div>${btn('reset', ic('RotateCcw', 18) + '重設')}</div>
 <div class="cityGrid">
 <section class="mapBox">
 <div class="overline"><div class="pillset" aria-label="起點">${['M', 'H'].map((t) => btn('start ' + t, ic(t === 'M' ? 'TrainFront' : 'House', 18) + hubs[t], 'aria-pressed="' + (w.start === t) + '"')).join('')}</div><span>虛構街區</span></div>
 <figure>${neighbourhood(w, res)}
 <figcaption><span class="dot A">甲校</span><span class="dot B">乙校</span><span class="dot same">共用路段</span><span class="notReal">示意圖 · 勿作導航</span></figcaption></figure>
 </section>
 <section class="journey">
 ${finding(w, res)}
 <div class="settings">${switchButtons}</div>
 ${w.rain ? '<p class="rainHint">在不超出最快路線 3 分鐘的前提下，選擇露天距離最短的路線。</p>' : ''}
 <div class="results">${times}</div>
 <p class="minorTitle">途中有變化？</p>
 <div class="extras">${switcher('out', '升降機停用')}${switcher('delay', '多等一輪燈', '加 45 秒')}</div>
 <div class="under">步速、等候時間和路線均為示範數據。${btn('model', '查看計算方法')}</div>
 </section>
 </div>
 <section class="more"><h2>從${hubs[w.start]}出發</h2>${detailsFor('A', res)}${detailsFor('B', res)}
 <p>請照顧者實地核對校門位置、開放時間、升降機和沿途情況。避開樓梯的路線未必適合所有人。</p></section>
 </main>`
  if (backTo)
    $$('[data-key]')
      .find((e) => e.dataset.key === backTo)
      ?.focus({ preventScroll: true })
}
function modelDetails() {
  pop(
    '怎樣計算路程和時間？',
    `<p>在虛構街區的 14 段行人路中，找出從公共起點到兩個校門而不重複經過同一地點的路線。預設選擇估計需時最短的路線。選「避開樓梯」會排除樓梯天橋，選「升降機停用」則會排除北面有蓋天橋。</p>
 <p>假設每分鐘步行 60 米。走 44 級樓梯另加 44 秒，乘升降機上落共預留 80 秒，等候交通燈預留 35 秒。如需再等一輪交通燈，另加 45 秒。以上數字只供示範，並非香港的平均數據。</p>
 <p>選擇「減少淋雨」後，先找出前往各校的最短時間。保留需時不超過最短時間加 3 分鐘的路線，再選露天距離最短的一條。如露天距離相同，則選擇較快的路線。</p>
 <p>示意圖沒有比例尺，路程以示例數據計算。實地試行前，請先核對校門位置和路面情況，切勿以學校中心座標代替校門位置。避開樓梯的路線未必符合無障礙通道的要求。</p>
 <p class="note">研究參考　${mainLink(refs.schools[1], refs.schools[0])}　${mainLink(refs.network[1], refs.network[0])}。本例不含真實街道資料，亦不取用位置。</p>`,
  )
}
function fieldNotes() {
  const res = compareWalk(walk)
  const sheet = `<article class="fieldPage">
 <h2>兩個校門，試行記錄</h2>
 <p>請與照顧者同行。切勿填寫住址、姓名或學生編號。</p>
 <p><b>日期</b>　＿＿＿＿＿　　<b>天氣</b>　＿＿＿＿＿　　<b>安排</b>　□ 上學　□ 放學</p>
 <p><b>公共起點</b>　＿＿＿＿＿＿＿＿＿＿＿　　<b>出發時間</b>　＿＿＿＿＿＿</p>
 <div class="trySchools">${['A', 'B']
   .map(
     (g) => `<section>
 <h3>${gates[g]}　＿＿＿＿＿＿</h3>
 <p>實際校門及開放時段　＿＿＿＿＿＿＿</p>
 <p>到校時間　＿＿＿＿　總共　＿＿ 分鐘</p>
 <p>等車　＿＿　等燈　＿＿　等升降機　＿＿</p>
 <p>□ 有樓梯　□ 有斜路　□ 等候處有上蓋</p>
 <p>最難步行或露天的路段　＿＿＿＿＿＿＿＿</p>
 <p>仍要核對　＿＿＿＿＿＿＿＿＿＿＿＿</p></section>`,
   )
   .join('')}</div>
 <h3>更換接送者後，還要試走哪段路？</h3>
 <p>另一個公共起點　＿＿＿＿＿＿＿＿＿　　試走路段　＿＿＿＿＿＿＿＿＿＿</p>
 <p>下一次會選哪條路線？為甚麼？　＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</p>
 <div class="fieldExample"><p><b>回顧遊戲 · 以下全屬虛構，請勿用作現實路線。</b></p>
 ${['A', 'B'].map((g) => `<p>${gates[g]} · ${seconds(res[g].seconds)}　${hubs[walk.start]} → ${roadNames(res[g])}</p>`).join('')}
 <p>${walk.noSteps ? '避開樓梯' : '可走樓梯'}　${walk.rain ? '減少淋雨' : '最快到達'}　${walk.out ? '升降機停用' : '升降機運作'}　等燈 ${walk.delay ? 80 : 35} 秒</p></div>
 <small>DD365　/　015　上學路線　·　與照顧者一起核對，試行記錄請自行保管。</small>
 </article>`
  const d = pop(
    '帶上記錄紙，實地走一次',
    `<div class="buttonRow">${act('download', ic('Download') + '下載試路紙') + btn('print', ic('Printer') + '列印', '', 'subtle')}</div>${sheet}`,
    'fieldDialog',
  )
  const css =
    'body{margin:0;color:#103e39;font-family:' +
    fm +
    '}.fieldPage{max-width:920px;margin:auto;padding:18px}h2{margin-top:0}p{line-height:1.65}.trySchools{display:grid;grid-template-columns:1fr 1fr;gap:18px}.trySchools section,.fieldExample{padding:14px;border:1px solid #90aaa1;border-radius:12px}.fieldExample{margin:18px 0 10px;font-size:14px;color:#4b5a59}.fieldExample p{margin:4px}.trySchools h3{margin:4px 0}@media screen and (max-width:790px){.trySchools{display:block}.trySchools section+section{margin-top:16px}}@media print{@page{size:A4;margin:12mm}body{font-size:13px}.fieldPage{padding:0}.fieldExample{font-size:12px}}'
  const html =
    '<!doctype html><html lang="zh-HK"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DD365 • 上學試路紙</title><style>' +
    css +
    '</style></head><body>' +
    sheet +
    '</body></html>'
  onKey(
    {
      download: () => saveBlob(new Blob([html], { type: 'text/html;charset=utf-8' }), '015-實地試路紙.html'),
      print: () => {
        d.close()
        const tmp = document.createElement('div')
        tmp.id = 'printPage'
        tmp.innerHTML = sheet
        document.body.append(tmp)
        window.addEventListener('afterprint', () => tmp.remove(), { once: true })
        window.print()
      },
    },
    d,
  )
}
onKey({
  model: modelDetails,
  field: fieldNotes,
  reset: () => {
    Object.assign(walk, initWalk())
    renderWalk('reset')
  },
  flag: (s) => {
    if (!['rain', 'noSteps', 'out', 'delay'].includes(s)) return
    walk[s] = !walk[s]
    renderWalk('flag ' + s)
  },
  start: (k) => {
    walk.start = k
    renderWalk('start ' + k)
  },
})
renderWalk()

})();
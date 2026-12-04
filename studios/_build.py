#!/usr/bin/env python3
"""Builds the six Fitplus studio pages from the content below.

Edit the words in STUDIOS, then run:   python3 website/studios/_build.py
Each studio becomes website/studios/<slug>.html. Layout lives in studio.css, behaviour in studio.js.
"""
import html, os

HERE = os.path.dirname(os.path.abspath(__file__))
A = "../assets"

STUDIOS = [
  dict(
    slug="fitness", short="Fitness", name="Fitness & Recovery", brand="Hawaii Fit Plus",
    tones=["#F4F0E7", "#F1ECE2", "#EEEBE0", "#E9EAE0", "#ECEBE1", "#E6E9DE"],
    title=("Train smarter,", "recover deeper."),
    intro="A calm training floor built around EMS technology, an aerobic studio, and a recovery suite with red light, sauna and ice bath. Short, focused sessions, then real time to recover.",
    hero=("studios/fitness.webp", "40% 50%", "A member stretching on a mat in a bright wooden studio"),
    good=["Strength", "Weight", "Energy", "Busy schedules", "Recovery"],
    story_title="Less time. <em>More of you.</em>",
    story=[
      "Most people don’t skip exercise because they don’t care. They skip it because the week runs out. So we built our training around that simple truth.",
      "At the heart of the studio is EMS-based training. A light suit sends gentle electrical pulses to your muscles as you move, so a short, guided session reaches deeper muscle groups than the same time on your own. Your coach stays beside you the whole way, turning the intensity up or down to match how you feel that day.",
      "Next door, the aerobic studio is where the energy lives: music, movement and a small group that keeps you coming back.",
    ],
    usp="And training here never ends at the last rep. A few steps from the floor is a recovery suite with <em>red light, sauna and an ice bath</em>, because strength is built while you rest. Your coach also sees what your physio and nutritionist have planned, so your body follows <em>one plan, not three</em>.",
    services=[
      ("EMS training", "Guided full-body sessions in an EMS suit, with a coach beside you from start to finish.", "1:1 · about 20 min"),
      ("Aerobic studio", "Lively small-group classes for heart, stamina and a better mood.", "Small groups"),
      ("Red light therapy", "A warm, quiet session used to support muscle recovery and skin.", "Recovery"),
      ("Sauna", "Dry heat to loosen tight muscles and slow the mind after a long week.", "Recovery"),
      ("Ice bath", "Short, supervised cold immersion to cool down and reset.", "Supervised"),
    ],
    pause=("photos/fitness.webp", "Strength is built in the hours after training, not only during it."),
    path=[
      ("First", "A body check-in", "A conversation and a few simple measurements: posture, body composition and how you move."),
      ("Then", "Your first EMS session", "Low intensity and plenty of explanation while your coach finds the level that feels right."),
      ("Each week", "A steady rhythm", "Training, aerobic classes and recovery, planned around your diary rather than against it."),
      ("Every few weeks", "Review and adjust", "We look at your progress together and change whatever needs changing."),
    ],
    joined_title="Your training, <em>never on its own.</em>",
    joined_text="Your coach is one part of a small team. When something hurts, needs fuel or needs a clearer head, the right person is already in the building.",
    joined=[("physio", "If something hurts, your coach and physio work it out together."),
            ("cafe", "Protein-rich meals after training, matched to your plan."),
            ("mind", "Motivation starts in the head. Counselling helps it last.")],
    lead=("sharaf-mishal.webp", "Sharaf Mishal", "Head of Fitness",
          "Sharaf leads the training floor and the recovery suite, and shapes every member’s programme together with the rest of the team.",
          "Adhil Muhammed, fitness coach"),
    faq=[
      ("Is EMS training safe?", "For most healthy adults, yes, when it is supervised. Before your first session we go through your health history. Some conditions, such as pregnancy or a pacemaker, mean EMS is not right for you, and your coach will plan something else."),
      ("Do I need to be fit already?", "Not at all. Sessions start gently and the intensity is set for you each time, whether you are starting out or coming back after a long break."),
      ("What should I bring?", "Comfortable clothes and a water bottle. Anything else you need, we will tell you at your first visit."),
    ],
  ),
  dict(
    slug="skin", short="Skin", name="Skin Clinic", brand="Hawaii Skin Clinic",
    tones=["#F5F0E8", "#F3EDE5", "#F1EBE3", "#EDE9E1", "#EFEAE2", "#E9E8DF"],
    title=("Skin care, with", "a doctor’s eye."),
    intro="Doctor-led skin treatments, body toning and a carefully chosen range of skincare, in a clinic that treats your skin as part of your whole health.",
    hero=("studios/skin.webp", "30% 50%", "A calm facial treatment"),
    good=["Acne", "Pigmentation", "Dull skin", "Early ageing", "Body toning"],
    story_title="Skin tells <em>the whole story.</em>",
    story=[
      "Breakouts, dullness, dark patches, the first fine lines. Skin is often the first place stress, sleep and food show up, and the last place most clinics look for the reason.",
      "Every plan here begins with a consultation, not a price list. Our doctor looks closely, explains honestly and recommends only what your skin needs. Treatments happen in the clinic, and the routine you follow at home is short, written down and built from products we stock and trust.",
    ],
    usp="Because the clinic shares a building with the gym, the kitchen and the counselling room, your skin plan can do something unusual: <em>take the rest of your life into account</em>. If your skin flares when you are stressed or eating badly, the people who can help with that are just down the corridor.",
    services=[
      ("Skin consultation", "A doctor’s assessment of your skin type, concerns and history, ending in a clear written plan.", "Doctor-led"),
      ("Clinical skin treatments", "Facials, peels and in-clinic procedures, chosen and timed for your skin.", "In clinic"),
      ("Body toning", "Non-surgical treatments to firm, tone and shape.", "Non-surgical"),
      ("Skincare products", "A small, doctor-approved range, so your home routine works with your treatments.", "Take home"),
      ("Grooming care", "Finishing touches for hands, feet and skin, together with our grooming studio.", "With grooming"),
    ],
    pause=("photos/facial.webp", "We would rather do fewer treatments, and do them for the right reason."),
    path=[
      ("First", "Consultation", "The doctor looks closely at your skin and asks about your routine, health and goals."),
      ("Then", "Your first treatment", "Only once you understand what it is for and what to expect afterwards."),
      ("Every day", "A simple home routine", "A few steps, written down, with products that work together."),
      ("Each visit", "Review", "Your plan is checked and adjusted, so it keeps up with your skin."),
    ],
    joined_title="Your skin, <em>looked after from every side.</em>",
    joined_text="Skin rarely has just one cause. Your doctor can bring in the people who look after the rest of you.",
    joined=[("cafe", "Food that is kind to your skin, planned with our nutritionist."),
            ("mind", "Stress often shows on the skin first. Talking helps."),
            ("grooming", "Grooming that works with your skin plan, not against it.")],
    lead=("salmanul-faris.webp", "Dr Salmanul Faris", "Wellness & Aesthetic Clinic",
          "Dr Salmanul leads the clinic’s skin and aesthetic care and oversees every member’s skin plan.", ""),
    faq=[
      ("Will I be pushed to buy products?", "No. We recommend only what your routine needs, and you are welcome to keep using products you already love."),
      ("Are the treatments painful?", "Most are comfortable. Some cause brief tingling or warmth. The doctor explains exactly what to expect before anything begins."),
      ("How soon will I see results?", "It depends on the concern. You will get an honest timeline at your first consultation, not a promise."),
    ],
  ),
  dict(
    slug="physio", short="Physio", name="Physio & Rehab", brand="Hawaii Physio & Rehab",
    tones=["#F1EFE6", "#EEEDE4", "#ECEBE2", "#E8E9E0", "#EAEAE1", "#E4E8DD"],
    title=("Moving freely,", "without the ache."),
    intro="Physiotherapy, rehabilitation and wellness massage, with the time to find the cause of pain, not just the place it shows up.",
    hero=("home/physio.webp", "50% 40%", "A physiotherapist treating a patient"),
    good=["Back & neck pain", "Sports injuries", "After surgery", "Stiffness", "Tension"],
    story_title="Pain is <em>a message.</em>",
    story=[
      "Back pain from long days at a desk. A knee that never quite recovered. A shoulder that complains every time you lift. Most pain has a story, and we take the time to hear it.",
      "Your physiotherapist starts with a careful assessment of how you move, then treats with hands-on therapy, guided exercise and clear advice for the days between sessions. Wellness massage is here too, for the tension that builds up quietly over weeks.",
    ],
    usp="What makes rehab work at Fitplus is what happens next. <em>Your physio and your coach share one plan</em>, so the exercises that heal you carry straight onto the training floor, and training never undoes the work done in the treatment room.",
    services=[
      ("Physiotherapy assessment", "A full look at how you move, where it hurts and why.", "First visit"),
      ("Pain & injury treatment", "Hands-on therapy and guided exercise for back, neck, joint and sports injuries.", "1:1"),
      ("Post-surgery rehab", "Step-by-step recovery after an operation, at a pace that is safe for you.", "Rehab"),
      ("Posture & desk care", "Small changes to how you sit, stand and work that add up.", "Everyday"),
      ("Wellness massage", "Relaxing and deep-tissue massage in a warm, private room.", "Unwind"),
    ],
    pause=("photos/physio.webp", "Treat the cause, and the pain usually follows it out the door."),
    path=[
      ("First", "Assessment", "We listen to your story and look at how you move, not only where it hurts."),
      ("Then", "Treatment", "Hands-on care and a clear plan, with an honest idea of how long it should take."),
      ("Between visits", "Home exercises", "A few simple movements to keep progress going on the days you are not here."),
      ("Finally", "Back to strength", "Your physio hands over to your coach, so you return to training safely."),
    ],
    joined_title="Recovery that <em>carries on</em> after the session.",
    joined_text="Healing is faster when the people around you know the plan. Your physio stays in touch with the rest of your team.",
    joined=[("fitness", "Your coach picks up exactly where rehab leaves off."),
            ("cafe", "Food that helps your body repair."),
            ("mind", "Long-term pain is tiring. Talking about it helps.")],
    lead=("mashood.webp", "Dr Mashood", "Physiotherapist",
          "Dr Mashood leads physiotherapy and rehab, and works closely with the fitness team on every return-to-training plan.", ""),
    faq=[
      ("Do I need a doctor’s referral?", "No, you can book directly. If we think you need a scan or another specialist, we will tell you and help you arrange it."),
      ("How many sessions will I need?", "It depends on the problem. After your assessment we will give you an honest estimate, and we never add sessions you do not need."),
      ("Is wellness massage only for people in pain?", "Not at all. It is for anyone who carries tension, or who simply needs an hour to let go."),
    ],
  ),
  dict(
    slug="grooming", short="Grooming", name="Personal Grooming", brand="Fitplus Salon",
    tones=["#F4EFE7", "#F2ECE4", "#EFEAE1", "#EBE9E0", "#EDE9E0", "#E7E8DE"],
    title=("Looking like yourself,", "only more so."),
    intro="Haircuts, beard care, hair and scalp treatments and occasion looks, in an unhurried salon where the person in the chair matters more than the trend.",
    hero=("home/styling.jpg", "50% 45%", "A calm salon chair by a window"),
    good=["Everyday grooming", "Special occasions", "Hair & scalp health", "Beard care"],
    story_title="The small things <em>you see every morning.</em>",
    story=[
      "Grooming is the care we notice most often: in the mirror before work, in photographs, in how we carry ourselves into a room. Done well, it quietly lifts the whole day.",
      "Our salon is calm, private and booked by appointment, so there is no waiting and no rush. Your stylist takes time to understand your hair, your face and how much effort you want to spend each morning, then gives you a look that is easy to keep.",
    ],
    usp="And because the salon works alongside our skin clinic, <em>the products and treatments used on your hair, scalp and skin are chosen with your skin plan in mind</em>. Nothing that undoes the care you are getting next door.",
    services=[
      ("Haircuts & styling", "Cuts that suit your face, your hair and your mornings.", "By appointment"),
      ("Beard & shave", "Shaping, trims and a proper hot-towel shave.", "Classic"),
      ("Hair & scalp care", "Treatments for dryness, dandruff and tired, thinning hair.", "Treatment"),
      ("Hands & feet", "Manicure, pedicure and simple care for the parts we forget.", "Care"),
      ("Occasion grooming", "Weddings, events and big days, with a trial run beforehand.", "Plan ahead"),
    ],
    pause=("photos/styling.webp", "A good haircut should still look good on day twenty."),
    path=[
      ("First", "A chat in the chair", "What you like, what you don’t, and how much time you want to spend on your hair."),
      ("Then", "Your cut", "Unhurried, with every step explained."),
      ("At home", "An easy routine", "Simple tips and the right products, so it looks right without effort."),
      ("Every few weeks", "On your rhythm", "Regular visits booked ahead, so you are never overdue."),
    ],
    joined_title="Grooming that <em>works with the rest of you.</em>",
    joined_text="Healthy hair and skin start well before the salon chair. Your stylist can lean on the rest of the team.",
    joined=[("skin", "Products and treatments matched to your skin plan."),
            ("cafe", "Healthy hair starts on your plate."),
            ("fitness", "Look sharp straight after your session.")],
    lead=("sajeer.webp", "Sajeer", "Salon & Personal Grooming",
          "Sajeer leads the salon and grooming team, and is the steady hand behind every cut.", ""),
    faq=[
      ("Do I need an appointment?", "Yes. Booking ahead keeps the salon quiet and means your stylist is ready for you when you arrive."),
      ("Can I come in before a wedding or event?", "Of course. For big days, book a trial a week or two before, so there are no surprises on the day."),
      ("Which products do you use?", "Gentle, good-quality products chosen with our skin clinic. If your skin is sensitive, tell us and we will adjust."),
    ],
  ),
  dict(
    slug="cafe", short="Cafe", name="Resto Cafe", brand="Hawaii Resto-Cafe",
    tones=["#F2EFE4", "#F0ECE1", "#EDEADE", "#E9E8DD", "#EBE9DE", "#E5E7DB"],
    title=("Food that fits", "your plan and your day."),
    intro="High-protein, good-fat meals cooked fresh in our own kitchen, half-cooked dishes to finish at home, clean raw ingredients and trusted supplements, all in one place.",
    hero=("studios/cafe.jpg", "50% 50%", "A colourful bowl of vegetables, chickpeas and greens"),
    good=["Weight goals", "Muscle gain", "Energy", "Busy weeks"],
    story_title="Most of wellness <em>happens in the kitchen.</em>",
    story=[
      "You can train hard and sleep well, but if food doesn’t keep up, progress stalls. And eating well is hardest exactly when life is busiest.",
      "So our kitchen does the hard part. The menu is built on protein and good fats, with honest portions and nothing hidden. Eat after a session, take a meal with you, or pick up half-cooked dishes that are ready in minutes at home. The shelves carry clean raw ingredients and a small range of supplements we are happy to stand behind.",
    ],
    usp="The difference is who is behind the menu. <em>Our nutritionist works with the kitchen and with your coach</em>, so what you order can match your plan: more protein on training days, lighter on rest days, without you counting a thing.",
    services=[
      ("The resto-cafe", "Fresh high-protein, good-fat meals and drinks, cooked every day.", "Eat in"),
      ("Half-cooked foods", "Prepared dishes that you finish at home in a few minutes.", "Take home"),
      ("Raw ingredients", "Clean, good-quality staples to cook with yourself.", "Pantry"),
      ("Supplements", "A small, trusted range, suggested only when food alone is not enough.", "When needed"),
      ("Nutrition guidance", "A food plan from our nutritionist, built around meals you enjoy.", "1:1"),
    ],
    pause=("home/cafe.webp", "Good food shouldn’t be a project. It should be ready when you are."),
    path=[
      ("First", "Talk to the nutritionist", "Your goals, your week and the food you actually like."),
      ("Then", "Your plan, as food", "The kitchen turns your plan into real meals on the menu."),
      ("Every day", "Eat here or take home", "Sit down after a session, or take half-cooked meals for the week."),
      ("As you go", "Adjust", "As your training and goals change, so does what is on your plate."),
    ],
    joined_title="Food that <em>knows your plan.</em>",
    joined_text="What you eat is connected to everything else we do. The kitchen talks to the rest of the team.",
    joined=[("fitness", "Fuel for training, and protein for recovery."),
            ("skin", "Meals that are kind to your skin."),
            ("physio", "Food that helps your body heal.")],
    lead=("shameer.webp", "Shameer P", "Resto-Cafe",
          "Shameer runs the resto-cafe and its kitchen, turning every member’s plan into food worth looking forward to.",
          "Shifa Gafoor, nutrition"),
    faq=[
      ("Do I have to follow a strict diet?", "No. Your plan is built around food you enjoy, with room for real life and the occasional treat."),
      ("Are supplements necessary?", "Usually not. We only suggest them when food alone isn’t enough for your goals, and we explain why."),
      ("Can I plan meals for the whole week?", "Yes. Ask the cafe team about half-cooked meals for the week, so busy days are already sorted."),
    ],
  ),
  dict(
    slug="mind", short="Mind", name="Mental Wellness", brand="Fitplus Counselling",
    tones=["#EFEFE6", "#ECECE3", "#EAEAE1", "#E6E8DF", "#E8E9E0", "#E2E7DC"],
    title=("A quiet room", "for a busy mind."),
    intro="Private, unhurried counselling for stress, sleep, relationships and the weight of everyday life. Because most of wellness happens on the inside.",
    hero=("studios/mind.webp", "62% 50%", "A woman meditating on a mat beside plants"),
    good=["Stress", "Sleep", "Motivation", "Life changes", "Balance"],
    story_title="Where the <em>eighty percent</em> lives.",
    story=[
      "We believe most of wellness is internal: your thoughts, your understanding, your mindset and the small things you practise every day. Training, food and treatments matter, but they are the smaller part.",
      "That is why counselling sits at the centre of Fitplus, not at the edge. In a calm, private room, a trained counsellor helps you make sense of what is weighing on you and find practical ways forward, at your own pace.",
    ],
    usp="It is also where everything else starts to stick. <em>The habits we build in the gym, the kitchen and the clinic last longer when the mind behind them is steady.</em> And what you share in this room stays here, unless you choose otherwise.",
    services=[
      ("One-to-one counselling", "Private sessions with a trained counsellor, at your own pace.", "Confidential"),
      ("Stress & life balance", "Practical ways to handle pressure at work and at home.", "Everyday"),
      ("Sleep & routine", "Gentle changes that help you rest better and wake up clearer.", "Habits"),
      ("Habit coaching", "Awareness, willpower and effort, turned into small daily practices.", "Growth"),
      ("Complete privacy", "Your notes stay with your counsellor unless you ask us to share them.", "Always"),
    ],
    pause=("home/mind.jpg", "Others can guide and support you. The real change comes from you."),
    path=[
      ("First", "A conversation", "No forms to perform for. Just time to say what is on your mind."),
      ("Then", "Understanding", "Together we find the patterns behind how you have been feeling."),
      ("Every day", "Small practices", "Simple things to try between sessions, chosen with you."),
      ("Over time", "Steadier ground", "More clarity, better sleep and a calmer way through the week."),
    ],
    joined_title="A steady mind <em>makes everything easier.</em>",
    joined_text="When you are ready, the rest of the club is here to support the changes you want to make.",
    joined=[("fitness", "Movement is one of the best things for a busy mind."),
            ("cafe", "What you eat affects how you feel."),
            ("physio", "Release the tension your body has been holding.")],
    lead=("shifa-gafoor.webp", "Shifa Gafoor", "Nutrition & Counselling",
          "Shifa leads counselling and nutrition, two parts of wellness that turn out to be closer than most people expect.", ""),
    faq=[
      ("Is what I say confidential?", "Yes. Nothing is shared with the rest of the team unless you ask us to share it."),
      ("Do I need a ‘problem’ to come?", "No. Many members come simply to think more clearly and feel steadier."),
      ("Is this the same as therapy?", "Counselling gives you support and practical tools. If you need clinical or medical care, we will help you find the right specialist."),
    ],
  ),
]

# the client's order: Hawaii Fit Plus first, its departments below it
ORDER = ["fitness", "physio", "mind", "skin", "cafe", "grooming"]
STUDIOS = sorted(STUDIOS, key=lambda s: ORDER.index(s["slug"]))
BY = {s["slug"]: s for s in STUDIOS}


# short and crisp, after the brand guidelines: one statement and three words per department
CRISP = {
    "fitness": ("Short, guided EMS sessions, then real recovery: red light, sauna and an ice bath. Strength that fits a busy week.", ["Strength", "Fitness", "Recovery"]),
    "physio": ("We find the cause of pain, not just where it shows up, and rebuild how you move, one step at a time.", ["Precision", "Trust", "Renewal"]),
    "mind": ("Private, unhurried sessions for stress, sleep and the weight of everyday life. What you share stays in the room.", ["Calm", "Clarity", "Balance"]),
    "skin": ("Every plan begins with a doctor's consultation, not a price list. Gentle care, with clinical precision.", ["Gentle", "Serene", "Refined"]),
    "cafe": ("Fresh, high-protein food with zero maida, preservatives or added sugar, matched to your plan.", ["Fresh", "Nourishing", "Everyday"]),
    "grooming": ("A calm, private salon by appointment. No waiting, no rush, just a sharper you.", ["Private", "Precise", "Polished"]),
}


def lockup(s, cls=""):
    """HAWAII over the department name, spread to the same width (the sub-brand lockup)."""
    letters = "".join("<i>&nbsp;</i>" if ch == " " else f"<i>{html.escape(ch)}</i>" for ch in s["name"].upper())
    serif = " serif" if s["slug"] == "skin" else ""
    return f'<span class="lockup {cls}"><i class="hw" role="img" aria-label="Hawaii"></i><span class="sub{serif}">{letters}</span></span>'


def dept_logo(s):
    """The department's own logo from the brand book, once it is in assets/depts/; until then a marked place for it."""
    for ext in ("svg", "png", "webp"):
        if os.path.exists(os.path.join(HERE, "..", "assets", "depts", f'{s["slug"]}.{ext}')):
            return f'<img class="dept-logo" src="{A}/depts/{s["slug"]}.{ext}" alt="{e(s["name"])}">'
    return lockup(s, "hero-lockup")

# section colours, top to bottom: hero, story, services, pause + path, joined, lead
TONES = ["#12322B", "#FEFDF5", "#1B473D", "#12322B", "#FEFDF5", "#12322B"]
NAV = "".join(f'<a href="{s["slug"]}.html"{{here_{s["slug"]}}}>{s["short"]}</a>' for s in STUDIOS)


def e(t):
    return html.escape(t, quote=True)


def page(i, s):
    nxt = STUDIOS[(i + 1) % len(STUDIOS)]
    t = TONES  # Evergreen: deep green rooms with two cream reading rooms
    nav = NAV.format(**{f"here_{x['slug']}": (' class="here" aria-current="page"' if x is s else "") for x in STUDIOS})
    crisp, pillars = CRISP[s["slug"]]
    story = '<p class="crisp rv">' + " ".join(f'<span class="w" style="--i:{k}">{e(w)}</span>' for k, w in enumerate(crisp.split())) + "</p>"
    story += '<div class="pillars rv d1">' + "".join(f"<span>{e(p)}</span>" for p in pillars) + "</div>"
    svc = "".join(f'<li><h3>{e(n)}</h3><p>{e(d)}</p><span class="tag">{e(g)}</span></li>' for n, d, g in s["services"])
    path = "".join(f'<div class="stop rv d{min(k,3)}"><span class="dot"></span><small>{e(a)}</small><h3>{e(b)}</h3><p>{e(c)}</p></div>'
                   for k, (a, b, c) in enumerate(s["path"]))
    joined = "".join(
        f'<li class="rv d{k}"><a href="{o}.html"><span class="th"><img src="{A}/thumbs/{o}.webp" alt="" loading="lazy" decoding="async" style="object-position:{BY[o]["hero"][1]}"></span>'
        f'<span><b>{e(BY[o]["name"])}</b><span>{e(why)}</span></span><i class="go"></i></a></li>'
        for k, (o, why) in enumerate(s["joined"]))
    faq = "".join(f'<div class="q"><button aria-expanded="false"><span>{e(q)}</span><i></i></button><div class="a"><div><p>{e(a)}</p></div></div></div>'
                  for q, a in s["faq"])
    good = "".join(f"<span>{e(g)}</span>" for g in s["good"])
    photo, lname, lrole, lline, lwith = s["lead"]
    with_html = f'<p class="with">Working alongside <b>{e(lwith)}</b>.</p>' if lwith else ""
    opts = "".join(f'<option{" selected" if x is s else ""}>{e(x["name"])}</option>' for x in STUDIOS)
    num = f"{i + 1:02d}"

    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#12322B">
<title>{e(s["name"])} — Fitplus</title>
<meta name="description" content="{e(s["intro"])}">
<link rel="icon" href="{A}/brand/brandmark-48.png" sizes="48x48">
<link rel="apple-touch-icon" href="{A}/brand/brandmark-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Inter:wght@400;500;600&family=Jost:wght@400&family=Cormorant+Garamond:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="studio.css">
<link rel="stylesheet" href="../shared/brand.css">
<style>:root{{--tone0:{t[0]}}}</style>
</head>
<body class="d-{s["slug"]}">
<!-- generated by _build.py — edit the content there, then run it again -->
<div class="veil" aria-hidden="true"></div>

<header class="top" id="top">
  <div class="in">
    <a href="../home/"><img class="logo l" src="{A}/brand/logo_light.webp" alt="Fitplus home"><img class="logo d" src="{A}/brand/logo_dark.webp" alt=""></a>
    <nav aria-label="Departments">{nav}</nav>
    <a class="cta" href="#join">Enquire</a>
  </div>
</header>


<main>
  <section class="s-hero" data-tone="{t[0]}" data-dark>
    <div class="glow"></div>
    <div class="melt"><img id="heroImg" src="{A}/{s["hero"][0]}" alt="{e(s["hero"][2])}" style="object-position:{s["hero"][1]}"></div>
    <div class="copy" id="heroCopy"><div>
      <a class="crumb fade" href="../home/#studios"><span class="ar"></span>Hawaii Fit Plus</a>
      <div class="dept fade"><span class="brand"><span class="plus"></span>Hawaii Fit Plus · Department {num}</span>{dept_logo(s)}</div>
      <h1 class="serif lines"><span><i>{e(s["title"][0])}</i></span><span><i><em>{e(s["title"][1])}</em></i></span></h1>
      <p class="intro fade" style="transition-delay:.7s">{e(s["intro"])}</p>
      <div class="facts fade" style="transition-delay:1s">
        <div><small>Department</small><b>{e(s["name"])}</b></div>
        <div><small>Led by</small><b><a href="#lead">{e(lname)}</a></b></div>
        <div><small>Good for</small><b>{e(", ".join(s["good"][:3]))}</b></div>
      </div>
    </div></div>
    <span class="cue"></span>
  </section>

  <section class="story" data-tone="{t[1]}">
    <div class="wrap grid">
      <div class="side"><span class="eyebrow rv">The idea</span><h2 class="serif rv d1">{s["story_title"]}</h2><span class="n rv d2">{num}</span></div>
      <div class="prose">{story}</div>
    </div>
  </section>

  <section class="services" data-tone="{t[2]}" data-dark>
    <div class="wrap">
      <div class="head">
        <div><span class="eyebrow rv">What happens here</span><h2 class="serif rv d1">Five ways we <em>look after you.</em></h2></div>
        <p class="rv d2">Everything below is part of your membership plan, booked around your week.</p>
      </div>
      <ol class="svc">{svc}</ol>
    </div>
  </section>

  <section class="pause" data-tone="{t[3]}" data-dark>
    <div class="img"><img id="pauseImg" src="{A}/{s["pause"][0]}" alt="" loading="lazy"></div>
    <div><blockquote id="quote">{e(s["pause"][1])}</blockquote><small>Fitplus · Thriving Life</small></div>
  </section>

  <section class="path" data-tone="{t[3]}" data-dark>
    <div class="wrap">
      <div class="head"><span class="eyebrow rv">Your path</span><h2 class="serif rv d1">How it <em>usually</em> goes.</h2></div>
      <div class="track" id="track"><span class="rule"><i id="rule"></i></span>{path}</div>
    </div>
  </section>

  <section class="joined" data-tone="{t[4]}">
    <div class="wrap grid">
      <div><span class="eyebrow rv">Joined up</span><h2 class="serif rv d1">{s["joined_title"]}</h2><p class="rv d2">{e(s["joined_text"])}</p></div>
      <ul class="links">{joined}</ul>
    </div>
  </section>

  <section class="lead" id="lead" data-tone="{t[5]}" data-dark>
    <div class="wrap grid">
      <div class="person rv">
        <figure><img src="{A}/team/{photo}" alt="{e(lname)}" loading="lazy"></figure>
        <span class="eyebrow">Led by</span>
        <h3>{e(lname)}</h3><span class="role">{e(lrole)}</span>
        <p>{e(lline)}</p>{with_html}
      </div>
      <div class="asks">
        <span class="eyebrow rv">Questions</span>
        <h2 class="serif rv d1">What people <em>ask first.</em></h2>
        <div class="rv d2">{faq}</div>
        <div class="good rv d3"><small>Good for</small>{good}</div>
      </div>
    </div>
  </section>

  <a class="next" href="{nxt["slug"]}.html" data-tone="{TONES[0]}" data-dark>
    <div class="img"><img src="{A}/{nxt["hero"][0]}" alt="" loading="lazy" style="object-position:{nxt["hero"][1]}"></div>
    <div class="t wrap">
      <span class="eyebrow">Next department · {(i + 2 if i + 1 < len(STUDIOS) else 1):02d}</span>
      <h2 class="serif">{e(nxt["name"])} <span class="ar"></span></h2>
      <p>{e(nxt["intro"].split(". ")[0].rstrip(".") + ".")}</p>
    </div>
  </a>

  <section class="join" id="join" data-tone="#12322B" data-dark>
    <div class="wrap grid">
      <div>
        <span class="eyebrow rv">Membership</span>
        <h2 class="serif rv d1">Start with <em>one studio.</em> Grow from there.</h2>
        <p class="rv d2">Every membership begins with a private visit. Leave your details and we’ll call to arrange it.</p>
      </div>
      <form class="rv d2" onsubmit="event.preventDefault();this.querySelector('button').firstChild.textContent='Thank you — this is a demo '">
        <label>Your name<input type="text" placeholder="Full name"></label>
        <label>Phone<input type="tel" placeholder="Mobile number"></label>
        <label>Most interested in<select><option>Everything</option>{opts}</select></label>
        <button class="btn">Request an invitation <i></i></button>
      </form>
    </div>
  </section>

  <footer class="foot" data-tone="#0C2420" data-dark>
    <div class="wrap">
      <div class="cols">
        <div><h4>Fitplus</h4><p>Thriving Life.<br>A wellness destination by Hawaii.</p></div>
        <div><h4>Hawaii Fit Plus</h4><p>{"<br>".join(f'<a href="{x["slug"]}.html">{e(x["name"])}</a>' for x in STUDIOS)}</p></div>
        <div><h4>Explore</h4><p><a href="../home/#philosophy">Why Fitplus</a><br><a href="../home/#team">Our team</a><br><a href="../home/#faq">Questions</a></p></div>
        <div><h4>Visit</h4><p>Club address goes here<br>City, State PIN</p></div>
        <div><h4>Talk to us</h4><p>Phone goes here<br>hello@example.com</p></div>
      </div>
      <img class="big" src="{A}/brand/logo_dark.webp" alt="">
    </div>
  </footer>
</main>

<script src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="studio.js"></script>
</body>
</html>
'''


if __name__ == "__main__":
    for i, s in enumerate(STUDIOS):
        out = os.path.join(HERE, s["slug"] + ".html")
        with open(out, "w", encoding="utf-8") as f:
            f.write(page(i, s))
        print("wrote", os.path.relpath(out))

---
title: Power Supply Meter
description: KDE Plasma 6 widget that shows the wattage your charger can deliver and warns when the battery drains while plugged in.
pubDatetime: 2026-12-06T13:15:00+01:00
tags:
  - kde-plasma
draft: false
---

%% optional keys: modDatetime, hideToc, hideEditPost, ogImage, timezone, canonicalUrl, syndication, author. The folder year must match pubDatetime. %%

%% outline ideas, delete when done: why I built it · what it shows · how it works (qml / upower) · install (opendesktop link) · what's next %%
I am happy to announce that I published my first FOSS contribution!! 
Have you ever used non-original Type-C power supply with our laptop and realised that your power consumption is bigger than its power rate? 

I was running some models on my GPU being plugged absolutely sure that I have that "desktop mode experience". However, my supply (or flaky connector, we will never know..) decided to give *God knows what wattage* instead of promised 130W. Which expectedly drained battery, and then when I had to unplug and relocate, battery had only ~35% which was not cool. 

So what did I ended up with? Its a circular progress bar. You should set your PC consumption in settings to your supply's wattage. Then when you will plug something that has lower power output, you will see how much exactly and will have time to act. It even gives you a popup when you're plugged in but battery is still discharging...

Maybe its wrong Type-C cable, maybe wrong charger. Maybe your powerbank is just got lazy, who knows. Now you're in control!

Anyways, here's [link](https://www.opendesktop.org/p/2382745/).
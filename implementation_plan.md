# Cosmic Evolution Infographic App Implementation Plan

## Goal
Create an interactive web application that visualizes the formation of galaxies from cosmic inflation to the present day, specifically for an audience unfamiliar with cosmology.

## Core Concept
A "Scrollytelling" or "Step-by-Step" interactive visualization using HTML5 Canvas. The user progresses through 5 stages, and the visual evolves accordingly.

## Stages
1.  **Inflation's Quantum Fluctuations**:
    *   Visual: White noise/static, very subtle.
    *   Text: "宇宙の始まり。ミクロな世界で「量子ゆらぎ」という小さなエネルギーの波が生まれました。"
2.  **Density Fluctuations**:
    *   Visual: The noise stretches and clumps. Larger patches of slightly denser (brighter) and less dense (darker) regions appear.
    *   Text: "インフレーション（急激な膨張）によって、その小さな波が引き伸ばされ、宇宙全体に「密度のムラ」ができました。"
3.  **Dark Matter Gravity Wells**:
    *   Visual: Dark matter (invisible but represented by gravity grid or dark purple clumps) gathers. The "wells" deepen.
    *   Text: "目に見えない「ダークマター」が重力で集まり始めます。これが物質を引き寄せる「重力のくぼみ（井戸）」を作ります。"
4.  **Baryon Inflow**:
    *   Visual: Normal matter (gas/baryons), represented as glowing particles, falls into the dark matter wells.
    *   Text: "重力のくぼみに、私たちが知っている物質（ガス）が流れ込みます。まるで水が谷に集まるように。"
5.  **Galaxy Formation**:
    *   Visual: The gas cools and condenses in the center of the wells, forming spinning stars and galaxies.
    *   Text: "集まったガスから星が生まれ、やがてそれらが集まって輝く「銀河」が形成されました。"

## Technical Stack
*   **HTML5**: Structure.
*   **CSS**: Styling (Space theme, typography).
*   **Vanilla JavaScript**: Canvas manipulation for the particle/grid system. No heavy external frameworks to keep it lightweight and easy to edit.

## File Structure
*   `index.html`: Main container.
*   `style.css`: Styles.
*   `script.js`: Visualization logic (Particle system, state machine for stages).

## Verification Plan
*   Open `index.html` in browser.
*   Click through the "Next" buttons or scroll to see the transitions.
*   Ensure text is legible and animations are smooth.

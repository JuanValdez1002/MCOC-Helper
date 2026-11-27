const params = new URLSearchParams(window.location.search);
const championName = params.get("name");
const details = document.getElementById("champion-details");

function createList(items = []) {
    return `
        <ul>
            ${items.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;
}

fetch("data.json")
    .then(response => response.json())
    .then(champions => {
        const champion = champions.find(
            item => item.name === championName
        );

        if (!champion) {
            details.textContent = "Champion not found.";
            return;
        }

        const stats = champion.baseStats || {};
        const attributes = champion.attributes || {};
        const abilities = champion.abilities || {};
        const synergies = champion.synergies || {};

        details.innerHTML = `
            <h1>${champion.name}</h1>

            <p><strong>Class:</strong> ${champion.class}</p>
            <p><strong>Released:</strong> ${champion.released}</p>
            <p>${champion.about}</p>

            <h2>Base Stats</h2>
            ${Object.entries(stats).map(([rarity, stat]) => `
                <h3>${rarity}</h3>
                <p><strong>Health:</strong> ${stat.health}</p>
                <p><strong>Attack:</strong> ${stat.attack}</p>
                <p><strong>Max Signature PI:</strong> ${stat.piMaxSignature}</p>
                ${stat.rank ? `<p><strong>Rank:</strong> ${stat.rank}</p>` : ""}
                ${stat.level ? `<p><strong>Level:</strong> ${stat.level}</p>` : ""}
            `).join("")}

            <h2>Champion Attributes</h2>
            <p><strong>Survivability:</strong> ${attributes.survivability}</p>
            <p><strong>Damage:</strong> ${attributes.damage}</p>
            <p><strong>Ease of Use:</strong> ${attributes.easeOfUse}</p>
            <p><strong>Utility:</strong> ${attributes.utility}</p>
            <p><strong>Defender Strength:</strong> ${attributes.defenderStrength}</p>

            <h2>Mechanics</h2>
            <p>${champion.mechanics}</p>

            <h2>Basic Abilities</h2>
            ${createList(champion.basicAbilities)}

            <h2>Strengths</h2>
            ${createList(champion.strengths)}

            <h2>Weaknesses</h2>
            ${createList(champion.weaknesses)}

            <h2>Abilities</h2>
            <p>
                Based on a Rank ${abilities.basedOn?.rank},
                Level ${abilities.basedOn?.level},
                ${abilities.basedOn?.rarity} Champion
            </p>

            <h3>Always Active</h3>
            ${abilities.alwaysActive?.map(ability => `
                <p>${ability.description}</p>
                <p><strong>Effect:</strong> ${ability.effect?.type}</p>
            `).join("") || ""}

            <h3>All Attacks</h3>
            ${abilities.allAttacks?.map(ability => `
                <p>${ability.description}</p>
                <p><strong>Effect:</strong> ${ability.effect?.type}</p>
                <p><strong>Amount:</strong> ${ability.effect?.amount || "N/A"}</p>
                <p><strong>Duration:</strong> ${ability.effect?.durationSeconds || "N/A"} seconds</p>
            `).join("") || ""}

            <h3>${abilities.signatureAbility?.name || "Signature Ability"}</h3>
            ${abilities.signatureAbility?.alwaysActive?.map(ability => `
                <p>${ability.description}</p>
                <p><strong>Effect:</strong> ${ability.effect?.type}</p>
                <p><strong>Damage:</strong> ${ability.effect?.directDamage || "N/A"}</p>
                <p><strong>Duration:</strong> ${ability.effect?.durationSeconds || "N/A"} seconds</p>
            `).join("") || ""}

            <h2>Synergy Bonuses</h2>
            ${Object.entries(synergies).map(([type, synergy]) => `
                <h3>${type}</h3>
                <p>
                    With:
                    ${synergy.champions?.map(champion => champion.name).join(", ")}
                </p>
                <p><strong>Bonus:</strong> ${synergy.bonus}</p>
            `).join("")}

            <h2>Recommended Masteries</h2>
            ${champion.recommendedMasteries?.map(mastery => `
                <h3>${mastery.name}</h3>
                <p>${mastery.description}</p>
            `).join("") || ""}
        `;
    })
    .catch(error => {
        details.textContent = "Could not load champion data.";
        console.error(error);
    });
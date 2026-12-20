if(window.self!==window.top)document.documentElement.classList.add("aae-embedded");

        // Glossary data
        

        const allEntries = glossaryData;
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        const availableLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']; // Complete glossary

        // Retain published links, including bookmark and comparison URLs.
        const previousHeadwords = new Map([
            [
                "Alarac's Sword",
                "Alaric's Sword"
            ],
            [
                "Argo Twelve and a Half",
                "Argo Twelve and Half"
            ],
            [
                "Ascend into the day",
                "Ascend into the city"
            ],
            [
                "Babylonia Oceanica",
                "Babylonia Oceania"
            ],
            [
                "Bjork (Swede)",
                "Bjonk (Swede)"
            ],
            [
                "Cassidy",
                "Cassady"
            ],
            [
                "Enniscorthy and Mary Margaret Sweeny",
                "Enniscorthy and Mary Sweeny"
            ],
            [
                "Non-cups",
                "Inertia"
            ],
            [
                "Kristjanses (Swede)",
                "Knistjanses (Swede)"
            ],
            [
                "Lost Years (The Seven)",
                "Lost Years (The Seven"
            ],
            [
                "Maleficient",
                "Maleficent"
            ],
            [
                "Megère (Ship on Master Map)",
                "Megčre (Ship on Master Map)"
            ],
            [
                "N (code name for Gregory McColum Papadiabolous)",
                "N (code name for Gregory Noonan McColum)"
            ],
            [
                "Ronald's Horn",
                "Roland's Horn"
            ],
            [
                "Sangre del Cristo",
                "San gre del Cristo"
            ],
            [
                "Simuka",
                "Sirnuka"
            ],
            [
                "Swede Bjork",
                "Swede Bjonk"
            ],
            [
                "Swede Kristjanses",
                "Swede Knistjanses"
            ],
            [
                "Sweeny, Mary Margaret",
                "Sweeny, Mary"
            ],
            [
                "Torre del Marfil",
                "Torre del Marifi"
            ],
            [
                "Weimar",
                "Weinar"
            ],
            [
                "World Consensus General",
                "World Consensus"
            ],
            [
                "Yoder, Art (One Shot)",
                "Yoder, Ant (One Shot)"
            ],
            [
                "Zabotski Folly (Zabotski House, Zabotski Happening)",
                "Zabotski Folly (Zabotsky House, Zabotski Happening)"
            ]
        ]);
        const updatedFragments = new Map([...previousHeadwords.keys()].map(name => [nameToFragment(name), generateSlug(name)]));
        function resolveFragment(value) {
            return updatedFragments.get(value) || value;
        }

        // Build cross-reference index: name → slug
        // Common-noun headwords are indexed (so explicit "See" pointers resolve)
        // but excluded from prose auto-linking, where they produce spurious links.
        const xrefStoplist = new Set(["Absinthe", "Action", "Adversary", "Affidavit", "Ageing", "Alcohol", "Amnesia", "Angels", "Anger", "Antagonist", "Antediluvian", "Antiquarian", "Anvils", "Ape-cat", "Apocryphal", "Arabic", "Arcades", "Arson", "Artist", "Ashes", "Assignment", "Attic", "Auditorium", "Aura", "Automobile", "Bagpipes", "Bait", "Bands", "Banjo", "Bank", "Banner", "Baptism", "Barge", "Bargirl", "Barley", "Barm", "Barmaid", "Barn", "Barrier", "Barroom", "Baseline", "Basic", "Basket", "Bath", "Baul", "Bear", "Beard", "Bearings", "Beef", "Beer", "Binnacle", "Birds", "Blackbirds", "Blackmail", "Blindness", "Blood", "Blow-mouths", "Bohemian", "Bone", "Bones", "Boondocks", "Boots", "Bottle", "Boundary", "Boxer", "Brain", "Branch", "Brass", "Brave", "Brawler", "Bread", "Breakwater", "Breathing", "Breeze", "Brews", "Bridge", "Bridge-playing", "Brigadier", "Brimstone", "Brood", "Brotherhood", "Brush", "Buffoon", "Bugger", "Buggy", "Building", "Bull", "Bunk", "Burial", "Burlesque", "Bush", "Bust", "Butcher", "Butterfly", "Buzzards", "Cabin", "Cables", "Cake", "Calf", "Camel", "Canal", "Candlelight", "Candles", "Canoe", "Capers", "Captain", "Carbine", "Cards", "Cargo", "Carnality", "Carnival", "Carnivals", "Carpenter", "Cart", "Cartographer", "Carvings", "Catch-words", "Cattle", "Cave", "Ceiling", "Centuries", "Ceremony", "Certainty", "Chain", "Chains", "Chair", "Chalice", "Chamber", "Chameleon", "Champion", "Chance", "Changeling", "Chaos", "Chaparral", "Charity", "Chart", "Chasm", "Chastity", "Cheese", "Chemicals", "Chest", "Chestnut", "Chiv", "Chloros", "Chocolate", "Chorus", "Chrome", "Chromosomes", "Cigar", "Circle", "Circuit", "Circus", "Citizen", "Cleavage", "Climax", "Climbing", "Clothes", "Clown", "Club", "Cobber", "Cobbles", "Coconut", "Code", "Coffin", "Cognomen", "Cognoscenti", "Colonial", "Color", "Comedian", "Comedy", "Commission", "Committee", "Companion", "Compassion", "Compulsion", "Conference", "Confession", "Confusion", "Congruence", "Conscience", "Consensus", "Consignment", "Consortium", "Conspiracies", "Contact", "Context", "Contingency", "Contingent", "Contract", "Contraption", "Convention", "Coons", "Coral", "Cord", "Corridor", "Corruption", "Cosmos", "Courage", "Covenant", "Cows", "Crack", "Crackerjacks", "Crafts", "Crags", "Credit", "Creed", "Creek", "Creepers", "Cremated", "Crime", "Crocked", "Cronies", "Crossroads", "Crow", "Crown", "Crystal", "Cucumbers", "Cult", "Culture", "Cures", "Curiosity", "Current", "Curse", "Curtain", "Cuscus", "Cypress", "Dago", "Darkness", "Darts", "Death", "Deer", "Demons", "Desert", "East", "Editor", "Effigy", "Electrum", "Emperor", "Epic", "Error", "Evil", "Exorcism", "Exotic", "Expedition", "Experience", "Experiment", "Expert", "Explanation", "Explorer", "Extinction", "Eyebrows", "Family", "Farmer", "Fascist", "Fetch", "Fetish", "Figs", "Figures", "Fire", "Firster", "Fish", "Fishy", "Flat", "Fleshpots", "Flies", "Flour", "Flowers", "Foot-painter", "Football", "Forebears", "Forebrain", "Forgery", "Fork", "Frogs", "Gadgets", "Galley", "Games", "Gargoyles", "Garlic", "Gasoline", "Gazelle", "Gems", "Genius", "Gentlemen", "Geography", "Geometry", "Ghost", "Ghostliness", "Governess", "Grace", "Graduate", "Grain", "Grandfather", "Granite", "Grapes", "Grass", "Grave", "Graveyard", "Gravity", "Gray", "Green", "Greenery", "Grindstones", "Groves", "Grubby", "Guardians", "Guilt", "Guitar", "Guts", "Gutter", "Habitation", "Hair", "Hallways", "Hammer", "Hammock", "Hamper", "Haste", "Head", "Hindi", "Hoax", "Hobo", "Homicide", "Honey", "Hooks", "Horses", "Hull", "Human", "Hunters", "Huracan", "Husband", "Hydrogen", "Hypnotism", "Hypocrisy", "Ichor", "Ideas", "Immortality", "Incarnation", "Incense", "Incubus", "Indulgence", "Infiltrates", "Information", "Jargon", "Jars", "Jazz", "Jazzers", "Jewelry", "Jewels", "Jingle", "Joker", "Jokers", "Journal", "Journey", "Juice", "Jungle", "Kabouter", "Keel", "Kerygmies", "Kidneys", "Kingdoms", "Kit-fox", "Knees", "Knife", "Kraut", "Learning", "Leaven", "Left-handed", "Leviathan", "Liberals", "Life", "Lingo", "Logorrhea", "Love", "Loyalty", "Magpie", "Magus", "Mainland", "Marbles", "Mathematics", "Medicos", "Mermaids", "Mice", "Mind-reader", "Monsters", "Mouse", "Noosphere", "Numbers", "Pentanesia", "Peso", "Pillar", "Possession", "Putty", "Pygmies", "Reading", "Rosin", "Self", "Semangat", "Seminary", "Seventy", "Shadow", "Shadows", "Sheleno", "Singulars", "Skylla", "Smooch", "Sphere", "Spider", "Sponsor", "Sports", "Squid", "Squirrels", "Syrinx", "Talisman", "Tattoo", "Trams", "Troll", "Turban", "Vair", "Vaudeville", "Veil", "Vellum", "Ventriloquist", "Virgin", "Virtue", "Vocation", "West"].map(s => s.toLowerCase()));
        const xrefIndex = new Map();
        const xrefNames = []; // For sorting by length (longest first)
        allEntries.forEach(entry => {
            const name = entry.name.trim();
            if (name) { // Index short names for explicit references, including Joy and X.
                const slug = generateSlug(name);
                xrefIndex.set(name.toLowerCase(), { name, slug });
                if (name.length >= 4 && !xrefStoplist.has(name.toLowerCase())) {
                    xrefNames.push(name);
                }
            }
        });
        // Match the whole balloon name before “Argo Twelve”, in either spelling.
        const balloonNames = ['Argo Twelve and a Half', 'Argo Twelve and Half'];
        const balloon = balloonNames.map(n => xrefIndex.get(n.toLowerCase())).find(Boolean);
        if (balloon) {
            for (const alias of balloonNames) {
                if (xrefIndex.has(alias.toLowerCase())) continue;
                xrefIndex.set(alias.toLowerCase(), balloon);
                xrefNames.push(alias);
            }
        }
        // Sort by length descending (match longer names first)
        xrefNames.sort((a, b) => b.length - a.length);

        // Build slug → entry lookup for popup system
        const slugToEntry = new Map();
        allEntries.forEach(entry => {
            const slug = generateSlug(entry.name);
            slugToEntry.set(slug, entry);
        });

        // Popup stack system
        const popupStack = [];
        

const POPUP_MARGIN = 16;
const POPUP_MAX_WIDTH = 700;

function normalizePopupAnchor(anchor) {
    if (!anchor) {
        return {
            x: Math.round(window.innerWidth / 2),
            y: Math.round(Math.min(window.innerHeight * 0.18, 120)),
            rectTop: null,
            rectBottom: null
        };
    }

    if (anchor.target && typeof anchor.clientX === 'number' && typeof anchor.clientY === 'number') {
        const rect = typeof anchor.target.getBoundingClientRect === 'function'
            ? anchor.target.getBoundingClientRect()
            : null;
        return {
            x: Math.round(anchor.clientX),
            y: Math.round(anchor.clientY),
            rectTop: rect ? Math.round(rect.top) : null,
            rectBottom: rect ? Math.round(rect.bottom) : null
        };
    }

    if (typeof anchor.getBoundingClientRect === 'function') {
        const rect = anchor.getBoundingClientRect();
        return {
            x: Math.round(rect.left + (rect.width / 2)),
            y: Math.round(rect.top + Math.min(rect.height / 2, 24)),
            rectTop: Math.round(rect.top),
            rectBottom: Math.round(rect.bottom)
        };
    }

    return {
        x: Math.round(typeof anchor.x === 'number' ? anchor.x : window.innerWidth / 2),
        y: Math.round(typeof anchor.y === 'number' ? anchor.y : Math.min(window.innerHeight * 0.18, 120)),
        rectTop: typeof anchor.rectTop === 'number' ? anchor.rectTop : null,
        rectBottom: typeof anchor.rectBottom === 'number' ? anchor.rectBottom : null
    };
}

function positionPopupCard(card, anchor) {
    if (!card) return;

    const normalizedAnchor = normalizePopupAnchor(anchor || card.__popupAnchor);
    card.__popupAnchor = normalizedAnchor;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const minPopupHeight = 180;
    const cardWidth = Math.min(POPUP_MAX_WIDTH, Math.max(320, viewportWidth - (POPUP_MARGIN * 2)));
    card.style.width = `${cardWidth}px`;

    const measuredWidth = card.offsetWidth || cardWidth;
    const preferredTop = normalizedAnchor.rectTop != null ? (normalizedAnchor.rectTop - 8) : (normalizedAnchor.y - 18);
    let top = Math.max(POPUP_MARGIN, preferredTop);
    let availableHeight = viewportHeight - top - POPUP_MARGIN;

    if (availableHeight < minPopupHeight) {
        top = Math.max(POPUP_MARGIN, viewportHeight - POPUP_MARGIN - minPopupHeight);
        availableHeight = viewportHeight - top - POPUP_MARGIN;
    }

    const left = Math.min(Math.max(POPUP_MARGIN, normalizedAnchor.x - (measuredWidth / 2)), viewportWidth - measuredWidth - POPUP_MARGIN);

    card.style.maxHeight = `${Math.round(availableHeight)}px`;
    card.style.top = `${Math.round(top)}px`;
    card.style.left = `${Math.round(left)}px`;
}

function repositionPopups() {
    popupStack.forEach((card) => {
        positionPopupCard(card, card.__popupAnchor);
    });
}

        function closePopup() {
            if (popupStack.length === 0) return;
            
            const card = popupStack.pop();
            card.remove();
            
            if (popupStack.length === 0) {
                // Remove overlay
                const overlay = document.getElementById('popupOverlay');
                if (overlay) overlay.remove();
                document.body.style.overflow = '';
            } else {
                // Unstack the top card
                const topCard = popupStack[popupStack.length - 1];
                topCard.classList.remove('stacked');
                topCard.style.transform = '';
                topCard.style.opacity = '';
                
                // Adjust remaining stacked cards
                popupStack.forEach((c, i) => {
                    if (i < popupStack.length - 1) {
                        c.style.transform = `scale(${0.95 - (popupStack.length - 1 - i) * 0.03}) translateY(${-(popupStack.length - 1 - i) * 15}px)`;
                        c.style.opacity = 0.7 - (popupStack.length - 1 - i) * 0.15;
                    }
                });
            }
        }
        
        function closeAllPopups() {
            while (popupStack.length > 0) {
                closePopup();
            }
        }

        // These exceptions affect automatic links only. Keep explicit “See” references.
        function proseTarget(name, entry, before, after) {
            if (name === 'Archipelago' && /<em>\s*$/.test(before) && /^\s*<\/em>/.test(after)) return null;
            if (name === 'Paul' && /^\s+the Eleventh\b/.test(after)) return null;
            if (name === 'Paradise' && entry === 'Bird of Paradise') return null;
            if (name === 'Michael' && entry === 'Garfield, Charlotte') return null;
            if (name === 'Biloxi' && ['Bait Bucket', 'Chair', 'Fish'].includes(entry)) {
                return xrefIndex.get('brannagan, john joseph biloxi');
            }
            if (name === 'Patrick') {
                if (['Brush', 'Purgatory'].includes(entry)) {
                    return xrefIndex.get('irish saint and magician (patrick plunket)');
                }
                if (['Boxer', 'Bridge-playing', 'Firm, The', 'Stranahan, Norma', 'Stranahan, Timothy Navisius'].includes(entry)) {
                    return xrefIndex.get('stranahan, patrick j.');
                }
                if (['Patrick J. Stranahan', 'Stranahan, Patrick J.'].includes(entry)) return null;
            }
            const target = xrefIndex.get(name.toLowerCase());
            return target && target.name !== entry ? target : null;
        }

        function linkifyDefinition(definition, currentEntryName) {
            // Don't process if no definition
            if (!definition) return definition;
            
            const currentLower = currentEntryName.toLowerCase();
            const linked = new Set(); // Track what we've already linked
            // A name in a source locator belongs to the citation, even when it is also a headword.
            const savedCitations = [];
            let result = definition.replace(/\[(?:A|D|MTM|PS|GD|CM|PG|MB)\b[^\]]*\]/g, citation => {
                const index = savedCitations.push(citation) - 1;
                return `[\uE000${index}\uE001]`;
            });
            
            // Helper function to create slug from name
            function makeSlug(name) {
                return name
                    .toLowerCase()
                    .replace(/['']/g, '')
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-+|-+$/g, '')
                    .substring(0, 60);
            }
            
            // Helper function to find entry by name (case-insensitive, flexible matching)
            function findEntry(searchName) {
                const searchLower = searchName.toLowerCase().trim();
                // Try exact match first
                if (xrefIndex.has(searchLower)) {
                    return xrefIndex.get(searchLower);
                }
                // Try without trailing period
                const withoutPeriod = searchLower.replace(/\.$/, '');
                if (xrefIndex.has(withoutPeriod)) {
                    return xrefIndex.get(withoutPeriod);
                }
                // Try prefix match for names extended by an alias or qualifier:
                // "papadiabolous (i)" should resolve to "papadiabolous (i) (gregory ...)".
                // Forward direction only, with a boundary character required, and the
                // shortest (most specific base) match wins.
                let best = null;
                for (const [key, info] of xrefIndex.entries()) {
                    if (key.length > withoutPeriod.length && key.startsWith(withoutPeriod)) {
                        const boundary = key.charAt(withoutPeriod.length);
                        if (boundary === ' ' || boundary === ',' || boundary === '(' || boundary === ':' || boundary === '.') {
                            if (!best || key.length < best.key.length) best = { key, info };
                        }
                    }
                }
                return best ? best.info : null;
            }
            
            // Process "See X" references
            // Pattern 1: See <em>Name.</em>
            result = result.replace(/See <em>([^<]+)<\/em>\.?/g, (match, name) => {
                const cleanName = name.replace(/\.$/, '').trim();
                const info = findEntry(cleanName);
                if (info) {
                    linked.add(cleanName.toLowerCase());
                    return `See <a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${renderCmsName(cleanName)}</a>`;
                }
                return match;
            });
            
            // Pattern 2: See Name entry [citation]. or See Name entry.
            result = result.replace(/See ([^[\]]+?) entry(?: \[[^\]]+\])?\.?/g, (match, name) => {
                const cleanName = name.trim();
                const info = findEntry(cleanName);
                if (info) {
                    linked.add(cleanName.toLowerCase());
                    // Preserve the citation if present
                    const citation = match.match(/(\[[^\]]+\])/);
                    const citationStr = citation ? ' ' + citation[1] : '';
                    return `See <a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${renderCmsName(cleanName)}</a>${citationStr}`;
                }
                return match;
            });
            
            // Pattern 3: See "Name" [citation].
            result = result.replace(/See "([^"]+)"(?: \[[^\]]+\])?\.?/g, (match, name) => {
                const cleanName = name.trim();
                const info = findEntry(cleanName);
                if (info) {
                    linked.add(cleanName.toLowerCase());
                    const citation = match.match(/(\[[^\]]+\])/);
                    const citationStr = citation ? ' ' + citation[1] : '';
                    return `See "<a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${renderCmsName(cleanName, { withoutQuotes: true })}</a>"${citationStr}`;
                }
                return match;
            });
            
            // Pattern 4: See Name. (simple, at end or followed by space)
            result = result.replace(/See ([A-Z][^.[\]]*?)\.(?=\s|$)/g, (match, name) => {
                const cleanName = name.trim();
                // Skip if already processed (contains <a tag)
                if (cleanName.includes('<a ')) return match;
                const info = findEntry(cleanName);
                if (info) {
                    linked.add(cleanName.toLowerCase());
                    return `See <a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${renderCmsName(cleanName)}</a>.`;
                }
                return match;
            });
            
            // Pattern 5: See also X references
            result = result.replace(/[Ss]ee also \*?<em>([^<]+)<\/em>\*?/g, (match, name) => {
                const cleanName = name.replace(/\.$/, '').trim();
                const info = findEntry(cleanName);
                if (info) {
                    linked.add(cleanName.toLowerCase());
                    const seeAlso = match.startsWith('S') ? 'See also' : 'see also';
                    return `${seeAlso} <a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${renderCmsName(cleanName)}</a>`;
                }
                return match;
            });
            
            result = result.replace(/[Ss]ee also ([A-Z][^.[\]]*?)\.(?=\s|$)/g, (match, name) => {
                const cleanName = name.trim();
                if (cleanName.includes('<a ')) return match;
                const info = findEntry(cleanName);
                if (info) {
                    linked.add(cleanName.toLowerCase());
                    const seeAlso = match.startsWith('S') ? 'See also' : 'see also';
                    return `${seeAlso} <a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${renderCmsName(cleanName)}</a>.`;
                }
                return match;
            });
            
            for (const name of xrefNames) {
                const nameLower = name.toLowerCase();
                
                // Skip self-references
                if (nameLower === currentLower) continue;
                
                // Skip if we've already linked this term
                if (linked.has(nameLower)) continue;
                
                // Create regex to match whole word, case-insensitive
                const escaped = escapeRegex(name);
                // Case-sensitive: prose "bark" must not link to the Bark; the entity's own
                // capitalization is required for an automatic link.
                const regex = new RegExp(`\\b(${escaped})\\b`);
                
                const match = result.match(regex);
                if (match) {
                    // Check if match is inside an HTML tag or already linked
                    const idx = match.index;
                    const before = result.substring(0, idx);
                    const openTags = (before.match(/<[^>]*$/g) || []).length;
                    const inTag = openTags > 0;
                    
                    // Check if inside an <a> tag
                    const lastAOpen = before.lastIndexOf('<a ');
                    const lastAClose = before.lastIndexOf('</a>');
                    const inLink = lastAOpen > lastAClose;
                    
                    // Single-word names: reject fragments of longer capitalized
                    // phrases ("Miss America", "Lake Borgne") by requiring lowercase
                    // or punctuation neighbors; leading articles are allowed.
                    let fragmentOfPhrase = false;
                    if (!name.includes(' ')) {
                        const beforeWords = before.replace(/<[^>]*>/g, ' ').trimEnd().split(/\s+/);
                        const prevWord = beforeWords[beforeWords.length - 1] || '';
                        const after = result.substring(idx + match[0].length).replace(/^<[^>]*>/, '');
                        const nextWord = (after.match(/^\s+([A-Za-z'\u2019-]+)/) || [,''])[1];
                        const articles = new Set(['The','A','An','El','La','Le','Les','Los']);
                        const prevCap = /^[A-Z]/.test(prevWord) && !articles.has(prevWord) && !/[.;:?!"\u201d\])]$/.test(prevWord);
                        const nextCap = /^[A-Z]/.test(nextWord);
                        fragmentOfPhrase = prevCap || nextCap;
                    }

                    if (!inTag && !inLink && !fragmentOfPhrase) {
                        const info = proseTarget(name, currentEntryName, before, result.slice(idx + match[0].length));
                        if (info) {
                            // Replace only first occurrence
                            const replacement = `<a href="#${info.slug}" class="xref" title="See: ${info.name.replace(/"/g, '&quot;')}">${getCmsStyleForName(info.name) === 'italic-foreign' ? renderCmsName(match[0], { style: 'italic-foreign' }) : escapeHtml(match[0])}</a>`;
                            result = result.substring(0, idx) + replacement + result.substring(idx + match[0].length);
                            linked.add(nameLower);
                        }
                    }
                }
            }
            
            return result.replace(/\[\uE000(\d+)\uE001\]/g, (_, index) => savedCitations[index]);
        }

// Enhanced filtering, rendering, and navigation
const sourceLabelMap = {
    A: 'Archipelago',
    D: 'The Devil Is Dead',
    MTM: 'More Than Melchisedech',
    PS: 'Postscript to More Than Melchisedech',
    GD: 'Great Day in the Morning',
    CM: 'The Casey Machine',
    PG: 'Promontory Goats',
    MB: 'How Many Miles to Babylon'
};

const sourceAliasMap = {
    A: ['Archipelago'],
    D: ['The Devil is Dead', 'The Devil Is Dead'],
    MTM: ['More Than Melchisedech'],
    PS: ['Postscript', 'More Than Melchisedech Postscript'],
    GD: ['Great Day in the Morning'],
    CM: ['The Casey Machine', 'Casey Machine'],
    PG: ['Promontory Goats'],
    MB: ['How Many Miles to Babylon']
};

const sourceCodeMap = {
    A: 'A',
    D: 'D',
    MTM: 'MTM',
    PS: 'PS',
    GD: 'GD',
    CM: 'CM',
    PG: 'PG',
    MB: 'MB'
};

const sourceLookupMap = new Map();

function normalizeSourceLookup(value) {
    return (value || '').toLowerCase().trim().replace(/\s+/g, ' ');
}

Object.entries(sourceCodeMap).forEach(([aliasCode, canonicalCode]) => {
    sourceLookupMap.set(normalizeSourceLookup(aliasCode), canonicalCode);
});

Object.entries(sourceLabelMap).forEach(([code, label]) => {
    [label, ...(sourceAliasMap[code] || [])].forEach(alias => {
        const normalizedAlias = normalizeSourceLookup(alias);
        if (normalizedAlias) sourceLookupMap.set(normalizedAlias, code);

        const withoutArticle = normalizedAlias.replace(/^the\s+/, '');
        if (withoutArticle && withoutArticle !== normalizedAlias) {
            sourceLookupMap.set(withoutArticle, code);
        }
    });
});

const filterState = {
    search: '',
    letter: null,
    source: 'all',
    tags: new Set()
};

const expandedSlugs = new Set();
const tagCategories = {"Religion & Theology": ["Catholic Church", "Saints", "Popes", "Sacraments", "Prayer & Devotion", "Religious Orders", "Theology", "Old Testament", "New Testament", "Apocalyptic", "Heaven & Hell", "Angels & Demons", "Sin & Redemption", "Miracles", "Liturgy", "Church History", "Mysticism", "Scripture", "Ecclesiastical", "Patristics"], "Supernatural & Mythological": ["Greek Mythology", "Argonautica", "Nymphs & Mermaids", "Ghosts & Spirits", "Magic & Sorcery", "Shapeshifting", "Immortality", "Prophecy & Visions", "Monsters & Creatures", "Folklore", "Other Mythologies", "The Devil", "Underworld", "Giants & Titans", "Cosmic Struggle"], "Maritime & Nautical": ["Ships", "Sailing", "Crew & Sailors", "Ports & Harbors", "Seas & Oceans", "Islands", "Maritime Trade", "Naval Warfare", "Fishing", "Shipwrecks"], "Geography & Places": ["New Orleans", "Louisiana", "Australia", "Ireland", "Italy", "Greece", "France", "Spain", "Middle East", "Pacific Theater", "Caribbean", "Africa", "Germany", "Eastern Europe", "Fictional Places"], "Characters & People": ["Finnegan", "Duffey", "Devils (Characters)", "Argonauts (Characters)", "Ekklesia", "Women Characters", "Historical Figures", "Literary Figures", "Minor Characters", "The Dead"], "War & Military": ["World War I", "World War II", "Soldiers", "Combat", "Weapons"], "Society & Culture": ["Bars & Taverns", "Alcohol", "Food & Dining", "Music", "Visual Arts", "Literature", "Theater", "Carnival", "Journalism", "Crime", "Money & Trade", "Clubs & Societies", "Occupations", "Family", "Social Class"], "Philosophy & Ideas": ["Metaphysics", "Time & Eternity", "History & Memory", "Dreams", "Identity", "Death & Mortality", "Resurrection", "Language & Words", "Paradox", "Creation"]};

function normalizeText(value) {
    return (value || '').toLowerCase().trim().replace(/\s+/g, ' ');
}

function escapeRegex(value) {
    return (value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripHtml(html) {
    return (html || '')
        .replace(/<\s*\/?(?:p|div|section|article|li|ul|ol|br|hr|h[1-6]|blockquote|table|tr|td|th)\b[^>]*>/gi, ' ')
        .replace(/<[^>]*>/g, '');
}

function generateSlug(name) {
    return nameToFragment(previousHeadwords.get(name) || name);
}

function nameToFragment(name) {
    return (name || '')
        .toLowerCase()
        .replace(/['’]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 60);
}

function getFirstLetter(name) {
    const match = (name || '').match(/[A-Za-z]/);
    return match ? match[0].toUpperCase() : '#';
}

function getCanonicalSourceCode(value) {
    if (!value) return null;
    const rawValue = String(value).trim();
    if (!rawValue) return null;

    const upperValue = rawValue.toUpperCase();
    if (sourceCodeMap[upperValue]) return sourceCodeMap[upperValue];

    const normalizedValue = normalizeSourceLookup(rawValue);
    return sourceLookupMap.get(normalizedValue) || sourceLookupMap.get(normalizedValue.replace(/^the\s+/, '')) || upperValue;
}

function getSourceCodeFromCitation(citation) {
    const match = (citation || '').match(/^([A-Z]+)/);
    return match ? getCanonicalSourceCode(match[1]) : null;
}

function getSourceLabel(code) {
    const canonicalCode = getCanonicalSourceCode(code);
    return sourceLabelMap[canonicalCode] || canonicalCode || code;
}

function decodeCitation(citation) {
    const match = (citation || '').match(/^(A|D|MTM|PS|GD|CM|PG|MB)\b(?:\s+B(\d+))?(?:\s*[:,]\s*|\s+(?=§))(.+)$/);
    if (!match) return citation;

    const [, sourceCode, book, locator] = match;
    let source = getSourceLabel(sourceCode);
    if (sourceCode === 'MTM' && book) {
        const volume = Number(book) <= 4 ? 'Tales of Chicago' : Number(book) <= 9 ? 'Tales of Midnight' : 'Argo';
        source = `${volume}, Book ${book}`;
    }
    if (/^\d+(?:[-–]\d+)?$/.test(locator)) {
        const unit = /[-–]/.test(locator) ? 'pages' : 'page';
        if (sourceCode === 'CM') return `${source}, provisional print ${unit} ${locator}`;
        return `${source}, printed ${unit} ${locator}`;
    }
    if (locator.startsWith('§')) {
        return `${source}, ${locator.replace(/^§§?\s*/, locator.startsWith('§§') ? 'sections ' : 'section ')}`;
    }
    return `${source}, ${locator}`;
}

const searchIndex = new Map();
const knownTagNames = new Set(allEntries.flatMap(entry => (entry.tags || []).map(normalizeText)));

function compactText(value) {
    return (value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function tokenizeLoose(value) {
    return Array.from(new Set(
        normalizeText(value)
            .split(/[^a-z0-9]+/g)
            .map(token => token.trim())
            .filter(token => token.length >= 2)
    ));
}

function getFuzzyDistanceLimit(term) {
    if (!term) return 0;
    if (term.length <= 4) return 1;
    if (term.length <= 8) return 2;
    return 3;
}

function withinEditDistance(a, b, maxDistance) {
    if (a === b) return true;
    if (!a || !b) return false;
    if (Math.abs(a.length - b.length) > maxDistance) return false;

    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j += 1) prev[j] = j;

    for (let i = 1; i <= a.length; i += 1) {
        curr[0] = i;
        let rowMin = curr[0];

        for (let j = 1; j <= b.length; j += 1) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            curr[j] = Math.min(
                prev[j] + 1,
                curr[j - 1] + 1,
                prev[j - 1] + cost
            );
            if (curr[j] < rowMin) rowMin = curr[j];
        }

        if (rowMin > maxDistance) return false;
        for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
    }

    return prev[b.length] <= maxDistance;
}

function hasFuzzyTokenMatch(term, tokens) {
    if (!term || term.includes(' ') || !Array.isArray(tokens) || tokens.length === 0) return false;
    const limit = getFuzzyDistanceLimit(term);
    return tokens.some(token => Math.abs(token.length - term.length) <= limit && withinEditDistance(term, token, limit));
}

const searchSynonymMap = new Map();

function addSearchSynonym(term, alias) {
    const normalizedTerm = normalizeText(term);
    const normalizedAlias = normalizeText(alias);
    if (!normalizedTerm || !normalizedAlias || normalizedTerm === normalizedAlias) return;
    if (!searchSynonymMap.has(normalizedTerm)) searchSynonymMap.set(normalizedTerm, new Set());
    searchSynonymMap.get(normalizedTerm).add(normalizedAlias);
}

Object.entries(sourceLabelMap).forEach(([code, label]) => {
    const normalizedCode = normalizeText(code);
    const normalizedLabel = normalizeText(label);
    addSearchSynonym(normalizedCode, normalizedLabel);
    addSearchSynonym(normalizedLabel, normalizedCode);

    const noArticleLabel = normalizedLabel.replace(/^the\s+/, '');
    if (noArticleLabel && noArticleLabel !== normalizedLabel) {
        addSearchSynonym(noArticleLabel, normalizedCode);
        addSearchSynonym(normalizedCode, noArticleLabel);
        addSearchSynonym(normalizedLabel, noArticleLabel);
        addSearchSynonym(noArticleLabel, normalizedLabel);
    }
});

Object.entries(sourceAliasMap).forEach(([code, aliases]) => {
    const canonicalLabel = sourceLabelMap[code] || code;
    aliases.forEach(alias => {
        addSearchSynonym(code, alias);
        addSearchSynonym(alias, code);
        addSearchSynonym(canonicalLabel, alias);
        addSearchSynonym(alias, canonicalLabel);
    });
});

Object.entries(sourceCodeMap).forEach(([aliasCode, canonicalCode]) => {
    if (aliasCode === canonicalCode) return;
    const canonicalLabel = sourceLabelMap[canonicalCode] || canonicalCode;
    addSearchSynonym(aliasCode, canonicalCode);
    addSearchSynonym(canonicalCode, aliasCode);
    addSearchSynonym(aliasCode, canonicalLabel);
    addSearchSynonym(canonicalLabel, aliasCode);
});

[['saint', 'st'], ['saints', 'saint'], ['argonaut', 'argo'], ['argonauts', 'argonaut'], ['argonauts', 'argo']].forEach(([term, alias]) => {
    addSearchSynonym(term, alias);
    addSearchSynonym(alias, term);
});

let searchIndexReady = false;

function buildSearchIndex() {
    if (searchIndexReady) return;

    allEntries.forEach(entry => {
        const slug = generateSlug(entry.name);
        const tags = Array.isArray(entry.tags) ? entry.tags : [];
        const citations = Array.isArray(entry.citations) ? entry.citations : [];
        const sources = Array.from(new Set(citations.map(getSourceCodeFromCitation).filter(Boolean)));
        const sourceLabels = sources.map(getSourceLabel).filter(Boolean);
        const definitionTextRaw = stripHtml(entry.definition).replace(/\s+/g, ' ').trim();
        const tokenSource = [entry.name || '', definitionTextRaw, tags.join(' '), sourceLabels.join(' '), citations.join(' ')].join(' ');

        searchIndex.set(slug, {
            slug,
            nameLower: normalizeText(entry.name),
            nameCompact: compactText(entry.name),
            definitionTextRaw,
            definitionText: normalizeText(definitionTextRaw),
            definitionCompact: compactText(definitionTextRaw),
            tagsText: normalizeText(tags.join(' ')),
            tagsCompact: compactText(tags.join(' ')),
            tagsList: tags.map(tag => normalizeText(tag)).filter(Boolean),
            tagsDisplayList: tags.slice(),
            citationsText: normalizeText(citations.join(' ')),
            citationsCompact: compactText(citations.join(' ')),
            citationsList: citations.map(citation => normalizeText(citation)).filter(Boolean),
            citationsDisplayList: citations.slice(),
            sourceCodes: sources.map(code => normalizeText(code)).filter(Boolean),
            sourceLabelsList: sourceLabels.map(label => normalizeText(label)).filter(Boolean),
            sourceDisplayList: sourceLabels.slice(),
            sourceLabelsText: normalizeText(sourceLabels.join(' ')),
            sourceLabelsCompact: compactText(sourceLabels.join(' ')),
            fullText: normalizeText(`${entry.name || ''} ${definitionTextRaw} ${tags.join(' ')} ${sourceLabels.join(' ')} ${citations.join(' ')}`),
            fullTextCompact: compactText(`${entry.name || ''} ${definitionTextRaw} ${tags.join(' ')} ${sourceLabels.join(' ')} ${citations.join(' ')}`),
            searchTokens: tokenizeLoose(tokenSource),
            definitionTokens: tokenizeLoose(definitionTextRaw),
            nameTokens: tokenizeLoose(entry.name || ''),
            tagTokens: tokenizeLoose(tags.join(' ')),
            citationTokens: tokenizeLoose(citations.join(' ')),
            sourceTokens: tokenizeLoose(`${sources.join(' ')} ${sourceLabels.join(' ')}`)
        });
    });

    searchIndexReady = true;
}

function ensureSearchIndex() {
    buildSearchIndex();
}

function normalizeSearchField(field) {
    const value = normalizeText(field);
    if (!value) return 'any';
    if (['tag', 'tags', 't'].includes(value)) return 'tag';
    if (['source', 'sources', 'book', 'books', 'src', 's'].includes(value)) return 'source';
    if (['cite', 'citation', 'citations', 'cit', 'c'].includes(value)) return 'citation';
    return 'any';
}

function expandSearchVariants(term, field = 'any') {
    const normalizedTerm = normalizeText(term);
    if (!normalizedTerm) return [];

    const variants = new Set([normalizedTerm]);
    const queue = [normalizedTerm];

    while (queue.length > 0) {
        const current = queue.shift();
        const directAliases = searchSynonymMap.get(current);
        if (directAliases) {
            directAliases.forEach(alias => {
                if (!variants.has(alias)) {
                    variants.add(alias);
                    queue.push(alias);
                }
            });
        }

        if (field === 'source' && /^[a-z]{2,}$/.test(current)) {
            const upperCode = current.toUpperCase();
            const codeNormalized = normalizeText(upperCode);
            if (!variants.has(codeNormalized)) {
                variants.add(codeNormalized);
            }
        }

        if (!current.includes(' ') && current.endsWith('s') && current.length >= 5) {
            const singular = current.slice(0, -1);
            if (!variants.has(singular)) {
                variants.add(singular);
                queue.push(singular);
            }
        }
    }

    return Array.from(variants);
}

// Distinguish printed pages from sections, even when the numbers coincide.
function numericLocator(value) {
    const m = normalizeText(value).match(/^(a|d|mb|gd|cm|mtm b\d+)\s*(:|§§?)\s*(\d+)(?:\s*[-–]\s*(\d+))?$/);
    return m && { key: m[1] + m[2][0], first: +m[3], last: +(m[4] || m[3]) };
}

function parseSearchQuery(query) {
    const text = (query || '').trim();
    if (!text) return [];

    const clauses = [];
    // Keep an MTM book number and its page or section together as one term.
    const regex = /(?:([a-z]+):)?(?:"([^"]+)"|((?:mtm\s+b\d+\s*[:§]§?\s*)?\S+))/gi;
    let match;

    while ((match = regex.exec(text)) !== null) {
        let field = normalizeSearchField(match[1]);
        // In A:27 the initial A belongs to the locator, not a search field.
        const rawValue = field === 'any' && match[1] ? match[0] : match[2] || match[3];
        const value = normalizeText(rawValue.replace(/^"|"$/g, ''));
        if (!value) continue;

        const locator = (field === 'any' || field === 'citation') && numericLocator(value);
        if (locator) field = 'citation';
        const exactCitation = field === 'citation' && !!match[2];
        const source = field === 'source' && sourceLookupMap.get(value);
        if (field === 'any' && match[0] === text && value.length === 1 && xrefIndex.has(value)) {
            field = 'headword';
        }
        const shouldKeep = field !== 'any' || /[:\d]/.test(rawValue) || value.length > 1;
        if (!shouldKeep) continue;

        const variants = expandSearchVariants(value, field);
        clauses.push({
            field,
            raw: rawValue,
            source, locator, exactCitation,
            value,
            variants,
            compactVariants: variants.map(compactText).filter(Boolean),
            isPhrase: value.includes(' ')
        });
    }

    return clauses;
}

function tokenizeSearch(query) {
    return Array.from(new Set(parseSearchQuery(query).map(clause => clause.value)));
}

function getBestVariantMatch(value, variants, compactVariants, options = {}) {
    const normalizedValue = normalizeText(value);
    if (!normalizedValue) return null;

    const compactValue = compactText(value);
    const tokens = options.tokens || tokenizeLoose(value);
    let best = null;

    const consider = (score, kind, variant) => {
        if (score == null || score <= 0) return;
        const candidate = { score, kind, variant };
        if (!best || candidate.score > best.score) best = candidate;
    };

    variants.forEach((variant, index) => {
        if (!variant) return;
        const compactVariant = compactVariants[index] || compactText(variant);

        if (normalizedValue === variant || (compactVariant && compactValue === compactVariant)) {
            consider(options.exact, 'exact', variant);
            return;
        }

        if (!options.skipStarts && (normalizedValue.startsWith(variant) || (compactVariant && compactValue.startsWith(compactVariant)))) {
            consider(options.starts, 'starts', variant);
            return;
        }

        if (normalizedValue.includes(variant) || (compactVariant && compactValue.includes(compactVariant))) {
            consider(options.includes, 'includes', variant);
            return;
        }

        if (options.fuzzy && !variant.includes(' ') && hasFuzzyTokenMatch(variant, tokens)) {
            consider(options.fuzzy, 'fuzzy', variant);
        }
    });

    return best;
}

// Drop-in replacement for extractDefinitionSnippet plus an HTML-preserving renderer.
// Excerpt selection keeps the existing algorithm; markup preserves indexed text.
function getDefinitionSnippetDetails(text, terms, maxLength = 220) {
    const plain = (text || '').replace(/\s+/g, ' ').trim();
    if (!plain) return { text: '', plain, start: 0, end: 0, leading: false, trailing: false };

    const lower = plain.toLowerCase();
    let bestIndex = Number.POSITIVE_INFINITY;
    let bestTerm = '';
    terms.forEach(term => {
        const normalizedTerm = normalizeText(term);
        if (!normalizedTerm) return;
        const index = lower.indexOf(normalizedTerm);
        if (index !== -1 && index < bestIndex) {
            bestIndex = index;
            bestTerm = normalizedTerm;
        }
    });

    let start = 0;
    let end = plain.length;
    if (!Number.isFinite(bestIndex)) {
        if (plain.length > maxLength) end = plain.slice(0, maxLength).trimEnd().length;
    } else {
        start = Math.max(0, bestIndex - 72);
        end = Math.min(plain.length, bestIndex + Math.max(bestTerm.length, 36) + 96);
        if (start > 0) {
            const nextSpace = plain.indexOf(' ', start);
            if (nextSpace !== -1 && nextSpace < bestIndex) start = nextSpace + 1;
        }
        if (end < plain.length) {
            const prevSpace = plain.lastIndexOf(' ', end);
            if (prevSpace > bestIndex) end = prevSpace;
        }
        while (start < end && /\s/.test(plain[start])) start += 1;
        while (end > start && /\s/.test(plain[end - 1])) end -= 1;
    }
    const leading = start > 0;
    const trailing = end < plain.length;
    const textValue = `${leading ? '…' : ''}${plain.slice(start, end)}${trailing ? '…' : ''}`;
    return { text: textValue, plain, start, end, leading, trailing };
}

function extractDefinitionSnippet(text, terms, maxLength = 220) {
    return getDefinitionSnippetDetails(text, terms, maxLength).text;
}

function renderDefinitionSnippetHtml(definition, details) {
    if (!details || !details.text) return '';
    if (!/<\s*(?:em|i)(?:\s|>)/i.test(definition || '')) return escapeHtml(details.text);
    const tokens = String(definition || '').match(/<[^>]*>|[^<]+|</g) || [];
    const letters = [];
    const italicFlags = [];
    let italicDepth = 0;
    let pendingSpace = false;
    let pendingSpaceItalic = false;
    const append = (text, italic) => {
        for (const character of text) {
            if (/\s/.test(character)) {
                if (letters.length) {
                    pendingSpace = true;
                    pendingSpaceItalic = italic;
                }
                continue;
            }
            if (pendingSpace) {
                letters.push(' ');
                italicFlags.push(pendingSpaceItalic && italic);
                pendingSpace = false;
            }
            // Keep UTF-16 offsets aligned with String.slice and the search index.
            for (let i = 0; i < character.length; i += 1) {
                letters.push(character[i]);
                italicFlags.push(italic);
            }
        }
    };
    tokens.forEach(token => {
        if (token.startsWith('<') && token.endsWith('>')) {
            // Match stripHtml: separate block/break boundaries, preserve inline adjacency.
            if (/^<\s*\/?(?:p|div|section|article|li|ul|ol|br|hr|h[1-6]|blockquote|table|tr|td|th)\b/i.test(token)) append(' ', false);
            if (/^<\s*\/(?:em|i)\s*>$/i.test(token)) italicDepth = Math.max(0, italicDepth - 1);
            else if (/^<\s*(?:em|i)(?:\s|>)/i.test(token)) italicDepth += 1;
        } else {
            append(token, italicDepth > 0);
        }
    });

    // A malformed source fragment must never change the excerpt's visible words.
    if (letters.join('') !== details.plain) return escapeHtml(details.text);
    let result = details.leading ? '…' : '';
    let run = '';
    let runItalic = false;
    const flush = () => {
        if (!run) return;
        const escaped = escapeHtml(run);
        result += runItalic ? `<em>${escaped}</em>` : escaped;
        run = '';
    };
    for (let i = details.start; i < details.end; i += 1) {
        const italic = italicFlags[i];
        if (run && italic !== runItalic) flush();
        runItalic = italic;
        run += letters[i];
    }
    flush();
    if (details.trailing) result += '…';
    return result;
}

function getSearchMatchInfo(entry, searchClauses) {
    if (!searchClauses.length) return { matches: true, score: 0, reasons: [], snippet: '' };

    ensureSearchIndex();

    const slug = generateSlug(entry.name);
    const meta = searchIndex.get(slug);
    if (!meta) return { matches: true, score: 0, reasons: [], snippet: '' };

    let score = 0;
    const reasonBits = [];
    const snippetTerms = [];

    const pushReason = (value) => {
        if (value && !reasonBits.includes(value)) reasonBits.push(value);
    };

    for (const clause of searchClauses) {
        let bestMatch = null;

        const consider = (area, text, match, extraScore = 0) => {
            if (!match) return;
            const candidate = {
                area,
                text,
                variant: match.variant,
                kind: match.kind,
                score: match.score + extraScore
            };
            if (!bestMatch || candidate.score > bestMatch.score) {
                bestMatch = candidate;
            }
        };

        if (clause.field === 'headword') {
            if (meta.nameLower === clause.value || (previousHeadwords.has(entry.name) && normalizeText(previousHeadwords.get(entry.name)) === clause.value)) consider('name', entry.name, { score: 760, kind: 'exact' });
        } else if (clause.field === 'any') {
            const former = previousHeadwords.get(entry.name);
            if (former) consider('name', former, getBestVariantMatch(former, clause.variants, clause.compactVariants, { exact: 750, starts: 500, includes: 330, fuzzy: 0, tokens: [] }));
            consider('name', entry.name, getBestVariantMatch(entry.name, clause.variants, clause.compactVariants, { exact: 760, starts: 520, includes: 340, fuzzy: 215, tokens: meta.nameTokens }));
        }

        // A full tag label must return the same entries as its filter button.
        if (clause.field === 'tag' && knownTagNames.has(clause.value)) {
            const index = meta.tagsList.indexOf(clause.value);
            if (index !== -1) {
                consider('tag', meta.tagsDisplayList[index], { score: 320, kind: 'exact', variant: clause.value });
            }
        } else if (clause.field === 'tag' || clause.field === 'any') {
            (meta.tagsList || []).forEach((tag, index) => {
                const displayTag = (meta.tagsDisplayList || [])[index] || tag;
                consider('tag', displayTag, getBestVariantMatch(tag, clause.variants, clause.compactVariants, { exact: clause.field === 'tag' ? 320 : 210, starts: clause.field === 'tag' ? 260 : 170, includes: clause.field === 'tag' ? 210 : 150, fuzzy: clause.field === 'tag' ? 145 : 110, tokens: meta.tagTokens }));
            });
        }

        if (clause.field === 'citation' || clause.field === 'any') {
            (meta.citationsList || []).forEach((citation, index) => {
                const displayCitation = (meta.citationsDisplayList || [])[index] || citation.toUpperCase();
                if (clause.locator || clause.exactCitation) {
                    const query = clause.locator;
                    const hit = numericLocator(citation);
                    const exact = citation.replace(/–/g, '-') === clause.value.replace(/–/g, '-');
                    const covers = !clause.exactCitation && query && hit && hit.key === query.key &&
                        query.first === query.last && hit.first <= query.first && hit.last >= query.last;
                    if (exact || covers) consider('citation', displayCitation, { score: exact ? 360 : 300, kind: 'citation' });
                    return;
                }
                consider('citation', displayCitation, getBestVariantMatch(citation, clause.variants, clause.compactVariants, { exact: clause.field === 'citation' ? 360 : 240, starts: clause.field === 'citation' ? 300 : 190, includes: clause.field === 'citation' ? 250 : 170, fuzzy: 0, tokens: meta.citationTokens }));
            });
        }

        if (clause.source) {
            if (meta.sourceCodes.includes(normalizeText(clause.source))) {
                consider('source', getSourceLabel(clause.source), { score: 308, kind: 'exact' });
            }
        } else if (clause.field === 'source' || clause.field === 'any') {
            (meta.sourceCodes || []).forEach(sourceCode => {
                consider('source', sourceCode.toUpperCase(), getBestVariantMatch(sourceCode, clause.variants, clause.compactVariants, { exact: clause.field === 'source' ? 300 : 180, starts: clause.field === 'source' ? 220 : 140, includes: clause.field === 'source' ? 180 : 110, fuzzy: 0, tokens: meta.sourceTokens }), 8);
            });
            (meta.sourceLabelsList || []).forEach((sourceLabel, index) => {
                const displaySource = (meta.sourceDisplayList || [])[index] || sourceLabel;
                consider('source', displaySource, getBestVariantMatch(sourceLabel, clause.variants, clause.compactVariants, { exact: clause.field === 'source' ? 280 : 170, starts: clause.field === 'source' ? 210 : 130, includes: clause.field === 'source' ? 170 : 105, fuzzy: 0, tokens: meta.sourceTokens }));
            });
        }

        if (clause.field === 'any') {
            consider('definition', meta.definitionTextRaw, getBestVariantMatch(meta.definitionText, clause.variants, clause.compactVariants, { exact: 150, includes: 95, fuzzy: 55, skipStarts: true, tokens: meta.definitionTokens }));
        }

        if (!bestMatch) {
            return { matches: false, score: 0, reasons: [], snippet: '' };
        }

        score += bestMatch.score;

        if (bestMatch.variant) {
            snippetTerms.push(bestMatch.variant);
        }
        if (clause.isPhrase && bestMatch.kind !== 'fuzzy') {
            score += 28;
        }

        if (bestMatch.area === 'name') {
            pushReason(bestMatch.kind === 'exact' ? 'Name match' : 'Name');
        } else if (bestMatch.area === 'definition') {
            pushReason(clause.isPhrase ? 'Definition phrase' : 'Definition');
        } else if (bestMatch.area === 'tag') {
            pushReason(`Tag: ${bestMatch.text}`);
        } else if (bestMatch.area === 'citation') {
            pushReason(`Citation: ${bestMatch.text}`);
        } else if (bestMatch.area === 'source') {
            pushReason(`Source: ${bestMatch.text}`);
        }
    }

    const fullQuery = searchClauses.map(clause => clause.value).join(' ').trim();
    const fullQueryCompact = compactText(fullQuery);
    if (fullQuery) {
        if (meta.nameLower === fullQuery || (fullQueryCompact && meta.nameCompact === fullQueryCompact)) {
            score += 420;
        } else if (meta.nameLower.startsWith(fullQuery) || (fullQueryCompact && meta.nameCompact.startsWith(fullQueryCompact))) {
            score += 180;
        } else if (meta.nameLower.includes(fullQuery) || (fullQueryCompact && meta.nameCompact.includes(fullQueryCompact))) {
            score += 110;
        }

        if (meta.definitionText.includes(fullQuery) || (fullQueryCompact && meta.definitionCompact.includes(fullQueryCompact))) score += 95;
        if (meta.citationsText.includes(fullQuery) || (fullQueryCompact && meta.citationsCompact.includes(fullQueryCompact))) score += 120;
        if (meta.tagsText.includes(fullQuery) || (fullQueryCompact && meta.tagsCompact.includes(fullQueryCompact))) score += 105;
    }

    const snippetDetails = getDefinitionSnippetDetails(meta.definitionTextRaw, snippetTerms.length > 0 ? snippetTerms : searchClauses.map(clause => clause.value));
    const snippet = snippetDetails.text;
    const snippetHtml = renderDefinitionSnippetHtml(entry.definition, snippetDetails);
    return { matches: true, score, reasons: reasonBits, snippet, snippetHtml };
}

function highlightHtmlContent(html, searchTerms) {
    if (!searchTerms || searchTerms.length === 0 || !html) return html;

    const pattern = new RegExp(`(${searchTerms
        .slice()
        .sort((a, b) => b.length - a.length)
        .map(escapeRegex)
        .join('|')})`, 'gi');

    return html
        .split(/(<[^>]+>)/g)
        .map(part => part.startsWith('<') ? part : part.replace(pattern, '<mark class="search-highlight">$1</mark>'))
        .join('');
}

function getAvailableSources() {
    const sourceMap = new Map();

    allEntries.forEach(entry => {
        const entrySources = new Set(
            (entry.citations || [])
                .map(getSourceCodeFromCitation)
                .filter(Boolean)
        );

        entrySources.forEach(code => {
            if (!sourceMap.has(code)) {
                sourceMap.set(code, {
                    code,
                    label: getSourceLabel(code),
                    count: 0
                });
            }
            sourceMap.get(code).count += 1;
        });
    });

    const preferredOrder = ['A', 'D', 'MTM', 'PS', 'GD', 'CM', 'PG', 'MB'];
    return Array.from(sourceMap.values()).sort((a, b) => {
        const aIndex = preferredOrder.indexOf(a.code);
        const bIndex = preferredOrder.indexOf(b.code);

        if (aIndex !== -1 || bIndex !== -1) {
            if (aIndex === -1) return 1;
            if (bIndex === -1) return -1;
            return aIndex - bIndex;
        }

        return a.label.localeCompare(b.label);
    });
}

function getCurrentHashSlug() {
    return resolveFragment(window.location.hash.slice(1));
}

function syncUrlState(hashSlug = getCurrentHashSlug()) {
    try {
        history.replaceState(null, '', buildUrlFromState(hashSlug));
    } catch (e) {
        // Ignore restricted contexts
    }
}

function setTagPanelOpen(isOpen) {
    const toggle = document.getElementById('tagFilterToggle');
    const panel = document.getElementById('tagFilterPanel');
    if (!toggle || !panel) return;

    toggle.classList.toggle('active', isOpen);
    panel.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
}

function populateSourceFilter() {
    const select = document.getElementById('bookFilter');
    if (!select) return;

    const sourceOptions = getAvailableSources();
    select.innerHTML = '<option value="all">All Sources</option>' +
        sourceOptions.map(source => {
            const label = `${source.label} (${source.count})`;
            return `<option value="${escapeHtml(source.code)}">${escapeHtml(label)}</option>`;
        }).join('');

    const hasCurrentValue = sourceOptions.some(source => source.code === filterState.source);
    if (!hasCurrentValue) {
        filterState.source = 'all';
    }
    select.value = filterState.source;
}

function syncLetterButtons() {
    document.querySelectorAll('.letter-btn').forEach(btn => {
        const isAllButton = btn.dataset.all === 'true';
        const letter = btn.dataset.letter || null;
        const isActive = isAllButton ? !filterState.letter : letter === filterState.letter;
        btn.classList.toggle('active', isActive);
    });
}

function syncTagButtons() {
    document.querySelectorAll('.tag-btn, .entry-tag').forEach(btn => {
        btn.classList.toggle('active', filterState.tags.has(btn.dataset.tag));
    });
}

function syncControlsFromState() {
    const searchInput = document.getElementById('searchInput');
    const sourceSelect = document.getElementById('bookFilter');

    if (searchInput) {
        searchInput.value = filterState.search;
    }
    if (sourceSelect) {
        sourceSelect.value = filterState.source;
    }

    syncLetterButtons();
    syncTagButtons();
    updateActiveFiltersDisplay();
    setTagPanelOpen(filterState.tags.size > 0);
}

function initLetterNav() {
    const nav = document.getElementById('letterNav');
    if (!nav) return;

    nav.innerHTML = '';

    const availableLetterSet = new Set(
        allEntries
            .map(entry => getFirstLetter(entry.name))
            .filter(letter => letter !== '#')
    );

    const allBtn = document.createElement('button');
    allBtn.className = 'letter-btn';
    allBtn.dataset.all = 'true';
    allBtn.type = 'button';
    allBtn.textContent = 'All';
    allBtn.addEventListener('click', () => {
        filterState.letter = null;
        applyFilters();
    });
    nav.appendChild(allBtn);

    alphabet.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.dataset.letter = letter;
        btn.type = 'button';
        btn.textContent = letter;

        if (!availableLetterSet.has(letter)) {
            btn.disabled = true;
            btn.classList.add('disabled');
        }

        btn.addEventListener('click', () => {
            if (!availableLetterSet.has(letter)) return;
            filterState.letter = letter;
            applyFilters();
        });

        nav.appendChild(btn);
    });

    syncLetterButtons();
}

function renderTagButtons(tags) {
    if (!Array.isArray(tags) || tags.length === 0) return '';
    const uniqueTags = [...new Set(tags)].sort((a, b) => a.localeCompare(b));
    return `
        <div class="entry-tags">
            <div class="citations-label">Tags</div>
            <div class="tag-list">
                ${uniqueTags.map(tag => `<button type="button" class="entry-tag${filterState.tags.has(tag) ? ' active' : ''}" data-tag="${escapeHtml(tag)}" title="Add ${escapeHtml(tag)} to filters">${escapeHtml(tag)}</button>`).join('')}
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
}


const cmsNameStyleConfig = {
    'italic-title': [
        'Razzle Daz',
        'Bark, The',
        'Gentleman Rounder',
        'Tucalul',
        'Táin, The',
        'Greek Anthology',
        'Chambers, The (school paper)',
        'Episodes of the Argo',
        'Chicago Herald and Examiner',
        'Chicago Tribune',
        'Cow County Roundup',
        'Crock, The',
        'Flaying of Cardinal Artemis',
        'Handbook of Treasons',
        'House and Home Happenings Magazine',
        'Jazz Magazine',
        'Jazz Sheet',
        'Karkik Kariki',
        'Les Contes Drolatiques',
        'Nattkarlet',
        'Neo-Centrist Review of Evolvate Socio-Geopolitical Motifs in a Disintegrating WorlD',
        'Night Charley',
        'Nocnik',
        'Pelican',
        'Resurrection of Count Finnegan, The',
        'Rule of St. Benedict',
        'Seven Roads',
        'Show-Bill',
        'Spanish Golden Book',
        'Sporting News',
        'St. Louis Globe',
        'St. Louis Post Dispatch',
        'Techne Iatrike',
        'The Answer',
        'The Back-Door of History',
        'The Baltimore Catechism',
        'To Karkik Kariki',
        'Trachtas',
        'Underground Eagle',
        'Union Sheet',
        'Voyages of Sindbad the Sailor',
        'Bulfinch\'s Mythology',
        'Captain Justice',
        'Eighteenth Book of Strange Encounters, The',
        'Flame Man (comic strip)',
        'Night Watch, The',
        'Quintessence of Ibsenism',
        'White Avenger'
    ],
    'quote-title': [
        'Corn Country Cantos',
        'Sonnets and Succotash',
        'Judgement Day',
        'Green Islands',
        'Books Abroad',
        'Arena del Mar',
        'Red Sky in the Morning',
        'Way Back in the Hills',
        'Whistle Stop Jump',
        'Grass Roots (Moles at the)',
        'Great Day Rime',
        'Interior Garden, The (story)',
        'Little Looking Glass',
        'Moles at the Grass Roots (Article)',
        'Urbe et Orbe',
        'Who is Iason, but Who is Also of the Other People',
        'Who is Meleager',
    ],
    'italic-ship': [
        "Anthony Ship",
        "Aragh",
        "Aral",
        "Argo",
        "Argo Twelve",
        "Argo Twelve and Half",
        "Blaireau, The",
        "Brunhilde",
        "Bumi",
        "Casa del Oro",
        "Catherine, The",
        "Celeste, Marie",
        "Delay",
        "Flying Serpent",
        "Hawk (boat/ship)",
        "Hind",
        "Holy Argo",
        "Land of Behest",
        "Marie Celeste",
        "Megčre (Ship on Master Map)",
        "Moonraker (Ship on Master Map)",
        "Navicula Petri (Peter Ship)",
        "Red Fox",
        "Renard Volante",
        "San gre del Cristo",
        "Sarcophagus",
        "St. Marc",
        "The Indiaman",
        "Torre del Marifi",
        "Virgen la mas Benigna",
        "World (2)"
    ],
    'italic-foreign': [
        'La Barque',
        'Adelphos',
        'Admiror audiens',
        'Aquilae congregabunt dumque In nostram memoriam quotiescumque',
        'Aquinas Redevivus',
        'Arca',
        'Ascendere',
        'Cabron',
        'Cardines',
        'Carrozza',
        'Casetta',
        'Cassino',
        'Castrare becchi',
        'Chloros',
        'Contadino',
        'Eabhraioch',
        'Eros',
        'Fare delle capriole',
        'Forma rotunda et globosa',
        'Gremium Matris',
        'Illo tempore---',
        'In hoc signo vincet',
        'In Petto',
        'Kathisate',
        'Magkaano ito?',
        'Malaki ibon',
        'Magnifica',
        'Meropen',
        'Metanoia',
        'Morphē',
        'Nisi esses sollicitus',
        'O quam beata Civitas!',
        'Pascha nostrum immolatus est Christus',
        'Petrus, Tu es',
        'Portae inferi non prevalebunt',
        'Quo vadis, filia mea?',
        'Sciocco',
        'Seelenfresser',
        'Semangat',
        'Superundate',
        'Thanatos',
        'tujuan',
        'vert',
        'Vettura',
        'Xenoi',
        'Zingaro (Gitano)',
        'Faulte des Boemes',
        'Hsien',
        'Populus tremuloides'
    ]
};

const cmsStyleBySlug = {};
Object.entries(cmsNameStyleConfig).forEach(([style, names]) => {
    names.forEach(name => {
        cmsStyleBySlug[generateSlug(name)] = style;
    });
});

function getCmsStyleForName(name) {
    return cmsStyleBySlug[generateSlug(name || '')] || null;
}

const cmsNameMarkupOverrides = {
    "Who is Iason, but Who is Also of the Other People": "<span class=\"cms-quoted-title\">\u201cWho Is Iason, but Who Is Also of the Other People\u201d</span>",
    "Who is Meleager": "<span class=\"cms-quoted-title\">\u201cWho Is Meleager\u201d</span>",
    "Neo-Centrist Review of Evolvate Socio-Geopolitical Motifs in a Disintegrating WorlD": "<span class=\"cms-title\">Neo-Centrist Review of Evolvate Socio-Geopolitical Motifs in a Disintegrating World</span>",

    "Clock (Argo as dating)": "Clock (<span class=\"cms-ship\">Argo</span> as dating)",
    "Masters of the Argo": "Masters of the <span class=\"cms-ship\">Argo</span>",
    "Molucca Sea (Sailed by Argo)": "Molucca Sea (Sailed by <span class=\"cms-ship\">Argo</span>)",
    "Original Argo crew (aka Animated Marvels)": "Original <span class=\"cms-ship\">Argo</span> crew (aka Animated Marvels)",
    "Argo Company (Teresa's account)": "<span class=\"cms-ship\">Argo</span> Company (Teresa's account)",
    "Holy Argo": "Holy <span class=\"cms-ship\">Argo</span>",
    "Hindrance (Aral)": "Hindrance (<span class=\"cms-ship\">Aral</span>)"
};

function renderCmsName(name, options = {}) {
    const rawName = name == null ? '' : String(name);
    if (Object.prototype.hasOwnProperty.call(cmsNameMarkupOverrides, rawName)) return cmsNameMarkupOverrides[rawName];
    const style = options.style || getCmsStyleForName(rawName);

    if (!style) return escapeHtml(rawName);

    // Vessel parentheticals describe the entry, not part of the proper name.
    const qualifierPattern = style === 'italic-ship'
        ? /^(.*?)(\s*\([^)]*\).*)$/
        : /^(.*?)(\s*\((?:boat\/ship|comic strip|school paper|ship|story|Article|book on|sect)\).*)$/i;
    const qualifierMatch = rawName.match(qualifierPattern);
    let baseName = qualifierMatch ? qualifierMatch[1] : rawName;
    const qualifier = qualifierMatch ? escapeHtml(qualifierMatch[2]) : '';
    let articlePrefix = '';
    let articleSuffix = '';
    if (style === 'italic-ship') {
        const invertedArticle = baseName.match(/^(.*?)(,\s*(?:The|A|An))$/);
        if (invertedArticle) {
            baseName = invertedArticle[1];
            articleSuffix = escapeHtml(invertedArticle[2]);
        }
        const leadingArticle = baseName.match(/^((?:The|the|A|a|An|an)\s+)(.+)$/);
        if (leadingArticle) {
            articlePrefix = escapeHtml(leadingArticle[1]);
            baseName = leadingArticle[2];
        }
    }
    const safeBase = escapeHtml(baseName);

    if (style === 'quote-title') {
        if (options.withoutQuotes) {
            return `<span class="cms-quoted-title-inner">${safeBase}</span>${qualifier}`;
        }
        return `<span class="cms-quoted-title">“${safeBase}”</span>${qualifier}`;
    }

    const className = style === 'italic-ship'
        ? 'cms-ship'
        : style === 'italic-foreign'
            ? 'cms-foreign'
            : 'cms-title';

    return `${articlePrefix}<span class="${className}">${safeBase}</span>${articleSuffix}${qualifier}`;
}


function handleEntryHeaderKeydown(event, header) {
    const headers = Array.from(document.querySelectorAll('.entry-header'));
    const currentIndex = headers.indexOf(header);

    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleEntry(header);
        return;
    }

    if (event.key === 'ArrowDown' && currentIndex < headers.length - 1) {
        event.preventDefault();
        headers[currentIndex + 1].focus();
    }

    if (event.key === 'ArrowUp' && currentIndex > 0) {
        event.preventDefault();
        headers[currentIndex - 1].focus();
    }

    if (event.key === 'Home' && headers.length > 0) {
        event.preventDefault();
        headers[0].focus();
    }

    if (event.key === 'End' && headers.length > 0) {
        event.preventDefault();
        headers[headers.length - 1].focus();
    }
}

function expandAll() {
    document.querySelectorAll('.entry').forEach(entry => {
        entry.classList.add('expanded');
        ensureEntryContent(entry);
        hydrateEntryResearch(entry);
        const slug = entry.dataset.slug;
        if (slug) expandedSlugs.add(slug);
        const header = entry.querySelector('.entry-header');
        if (header) header.setAttribute('aria-expanded', 'true');
    });
    syncUrlState('');
}

function collapseAll() {
    document.querySelectorAll('.entry').forEach(entry => {
        entry.classList.remove('expanded');
        const slug = entry.dataset.slug;
        if (slug) expandedSlugs.delete(slug);
        const header = entry.querySelector('.entry-header');
        if (header) header.setAttribute('aria-expanded', 'false');
    });
    syncUrlState('');
}

function filterByLetter(letter) {
    filterState.letter = letter || null;
    applyFilters();
}

function filterByBook(book) {
    filterState.source = book === 'all' ? 'all' : (getCanonicalSourceCode(book) || 'all');
    applyFilters();
}

function countEntriesPerTag() {
    const counts = {};
    allEntries.forEach(entry => {
        (entry.tags || []).forEach(tag => {
            counts[tag] = (counts[tag] || 0) + 1;
        });
    });
    return counts;
}

function toggleTagFilter(tag, options = {}) {
    if (!tag) return;
    const { forceAdd = false, forceOpen = false } = options;

    if (forceAdd) {
        filterState.tags.add(tag);
    } else if (filterState.tags.has(tag)) {
        filterState.tags.delete(tag);
    } else {
        filterState.tags.add(tag);
    }

    if (forceOpen || filterState.tags.size > 0) {
        setTagPanelOpen(true);
    }
    applyFilters();
}

function initTagFilters() {
    const container = document.getElementById('tagCategories');
    const toggle = document.getElementById('tagFilterToggle');
    if (!container || !toggle) return;

    const counts = countEntriesPerTag();
    const categorizedTags = new Set();
    let html = '';

    for (const [category, tags] of Object.entries(tagCategories)) {
        const activeTags = tags.filter(tag => counts[tag] > 0);
        if (activeTags.length === 0) continue;

        activeTags.forEach(tag => categorizedTags.add(tag));
        html += '<div class="tag-category"><div class="tag-category-header">' + escapeHtml(category) + '</div><div class="tag-list">';
        activeTags.forEach(tag => {
            html += '<button class="tag-btn" type="button" data-tag="' + escapeHtml(tag) + '">' + escapeHtml(tag) + '<span class="count">(' + counts[tag] + ')</span></button>';
        });
        html += '</div></div>';
    }

    const uncategorized = Object.keys(counts)
        .filter(tag => !categorizedTags.has(tag))
        .sort((a, b) => a.localeCompare(b));

    if (uncategorized.length > 0) {
        html += '<div class="tag-category"><div class="tag-category-header">Other Tags</div><div class="tag-list">';
        uncategorized.forEach(tag => {
            html += '<button class="tag-btn" type="button" data-tag="' + escapeHtml(tag) + '">' + escapeHtml(tag) + '<span class="count">(' + counts[tag] + ')</span></button>';
        });
        html += '</div></div>';
    }

    container.innerHTML = html;

    container.querySelectorAll('.tag-btn').forEach(button => {
        button.addEventListener('click', () => {
            toggleTagFilter(button.dataset.tag, { forceOpen: true });
        });
    });

    toggle.addEventListener('click', () => {
        const shouldOpen = !toggle.classList.contains('active');
        setTagPanelOpen(shouldOpen);
    });

    syncTagButtons();
    updateActiveFiltersDisplay();
}

function initSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;

    let debounceTimer;
    input.addEventListener('input', (event) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            filterState.search = event.target.value.trim();
            applyFilters();
        }, 180);
    });
}



// Research workbench enhancements
filterState.citation = filterState.citation || '';

const compareState = { slugs: [] };
const entryResearchCache = new Map();
const entryMeta = new Map();
const tagToSlugs = new Map();
const sourceToSlugs = new Map();
const citationToSlugs = new Map();
const nameTokenToSlugs = new Map();

function addToLookup(map, key, slug) {
    if (!key || !slug) return;
    if (!map.has(key)) map.set(key, new Set());
    map.get(key).add(slug);
}

function getSignificantTokens(text) {
    return Array.from(new Set(
        normalizeText(text)
            .split(/[^a-z0-9]+/g)
            .filter(token => token.length >= 4)
    ));
}

let researchIndexesReady = false;

function buildResearchIndexes() {
    if (researchIndexesReady) return;

    entryResearchCache.clear();
    entryMeta.clear();
    tagToSlugs.clear();
    sourceToSlugs.clear();
    citationToSlugs.clear();
    nameTokenToSlugs.clear();

    allEntries.forEach(entry => {
        const slug = generateSlug(entry.name);
        const tags = Array.isArray(entry.tags) ? Array.from(new Set(entry.tags)) : [];
        const citations = Array.isArray(entry.citations) ? Array.from(new Set(entry.citations)) : [];
        const sources = Array.from(new Set(citations.map(getSourceCodeFromCitation).filter(Boolean)));
        const nameTokens = getSignificantTokens(entry.name);

        entryMeta.set(slug, { slug, tags, citations, sources, nameTokens });
        tags.forEach(tag => addToLookup(tagToSlugs, tag, slug));
        citations.forEach(citation => addToLookup(citationToSlugs, citation, slug));
        sources.forEach(source => addToLookup(sourceToSlugs, source, slug));
        nameTokens.forEach(token => addToLookup(nameTokenToSlugs, token, slug));
    });

    researchIndexesReady = true;
}

function ensureResearchIndexes() {
    buildResearchIndexes();
}

const scheduleWhenIdle = window.requestIdleCallback
    ? (callback) => window.requestIdleCallback(callback, { timeout: 1200 })
    : (callback) => window.setTimeout(callback, 48);

let idleWarmupScheduled = false;

function scheduleIdleIndexWarmup() {
    if (idleWarmupScheduled) return;
    idleWarmupScheduled = true;

    scheduleWhenIdle(() => {
        ensureResearchIndexes();
        scheduleWhenIdle(() => {
            ensureSearchIndex();
        });
    });
}

function sanitizeCompareState() {
    compareState.slugs = compareState.slugs
        .filter((slug, index, arr) => slugToEntry.has(slug) && arr.indexOf(slug) === index)
        .slice(-2);
}

function getEntryMetaBySlug(slug) {
    ensureResearchIndexes();
    return entryMeta.get(slug) || { slug, tags: [], citations: [], sources: [], nameTokens: [] };
}

function isComparing(slug) {
    return compareState.slugs.includes(slug);
}

function getWeight(bucketSize, base, minimum) {
    return Math.max(minimum, Math.round(base / Math.log2((bucketSize || 1) + 1)));
}

function summarizeList(values, limit = 3) {
    if (!Array.isArray(values) || values.length === 0) return '';
    const trimmed = values.slice(0, limit);
    const extra = values.length - trimmed.length;
    return extra > 0 ? `${trimmed.join(', ')} +${extra}` : trimmed.join(', ');
}

function describeRelatedness(sourceMeta, candidateMeta) {
    const sharedCitations = sourceMeta.citations.filter(citation => candidateMeta.citations.includes(citation));
    const sharedTags = sourceMeta.tags.filter(tag => candidateMeta.tags.includes(tag));
    const sharedSources = sourceMeta.sources.filter(source => candidateMeta.sources.includes(source)).map(getSourceLabel);
    const bits = [];

    if (sharedCitations.length > 0) bits.push(`shares ${sharedCitations[0]}`);
    if (sharedTags.length > 0) bits.push(`tags: ${summarizeList(sharedTags, 2)}`);
    if (sharedSources.length > 0 && sharedCitations.length === 0) bits.push(`source: ${summarizeList(sharedSources, 2)}`);

    return bits.join(' · ');
}

function getRelatedEntries(entry, limit = 6) {
    ensureResearchIndexes();
    const slug = generateSlug(entry.name);
    const cached = entryResearchCache.get(slug);
    if (cached) return cached.slice(0, limit);

    const sourceMeta = getEntryMetaBySlug(slug);
    const candidateScores = new Map();

    function addScore(candidateSlug, score) {
        if (!candidateSlug || candidateSlug === slug) return;
        candidateScores.set(candidateSlug, (candidateScores.get(candidateSlug) || 0) + score);
    }

    sourceMeta.citations.forEach(citation => {
        const bucket = citationToSlugs.get(citation);
        if (!bucket) return;
        const weight = getWeight(bucket.size, 180, 28);
        bucket.forEach(candidateSlug => addScore(candidateSlug, weight));
    });

    sourceMeta.tags.forEach(tag => {
        const bucket = tagToSlugs.get(tag);
        if (!bucket) return;
        const weight = getWeight(bucket.size, 56, 6);
        bucket.forEach(candidateSlug => addScore(candidateSlug, weight));
    });

    sourceMeta.sources.forEach(source => {
        const bucket = sourceToSlugs.get(source);
        if (!bucket) return;
        const weight = getWeight(bucket.size, 24, 2);
        bucket.forEach(candidateSlug => addScore(candidateSlug, weight));
    });

    sourceMeta.nameTokens.forEach(token => {
        const bucket = nameTokenToSlugs.get(token);
        if (!bucket || bucket.size > 40) return;
        const weight = getWeight(bucket.size, 16, 2);
        bucket.forEach(candidateSlug => addScore(candidateSlug, weight));
    });

    const related = Array.from(candidateScores.entries())
        .map(([candidateSlug, score]) => {
            const relatedEntry = slugToEntry.get(candidateSlug);
            if (!relatedEntry) return null;
            const candidateMeta = getEntryMetaBySlug(candidateSlug);
            return {
                slug: candidateSlug,
                entry: relatedEntry,
                score,
                summary: describeRelatedness(sourceMeta, candidateMeta) || 'Shared themes and sources'
            };
        })
        .filter(Boolean)
        .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return a.entry.name.localeCompare(b.entry.name, undefined, { sensitivity: 'base' });
        });

    entryResearchCache.set(slug, related);
    return related.slice(0, limit);
}

function renderCompareButton(slug, label = null) {
    const active = isComparing(slug);
    const text = label || (active ? 'Remove from compare' : 'Compare');
    return `<button type="button" class="compare-toggle${active ? ' active' : ''}" data-compare-slug="${escapeHtml(slug)}" aria-pressed="${String(active)}">${escapeHtml(text)}</button>`;
}

function renderEntryTools(entry) {
    return `<div class="entry-tools">${renderCompareButton(generateSlug(entry.name))}</div>`;
}

// Print page numbers in the existing index are provisional. The pairs below
// follow each definition in reading order, including repeated locators.
const caseyReferences = new Map([["animated-marvels",[["CM:51","511"]]],["brain",[["CM:45","503"]]],["cannibalism",[["CM:46–47","505"]]],["care-perpetual",[["CM:53","513"]]],["casey-machine",[["CM:45–46","503"],["CM:47–48","506–507"],["CM:48–49","507–509"],["CM:50–52","508, 510, 512"],["CM:46–47","505, 509"],["CM:51–52","511–512"],["CM:51–53","511–513"],["CM:54","514"],["CM, Addenda","515–516"]]],["chaldee",[["CM:52","512"]]],["coin-parlor",[["CM:45","503"]]],["condensors",[["CM:48","507"]]],["conscience",[["CM:48","507"]]],["continuous-flow-federal-funding",[["CM:52–53","512–513"]]],["counterpart-funds",[["CM:52–53","513"]]],["death",[["CM:46","504"],["CM:51","511"],["CM:46","505"]]],["duckhunter-crissie",[["CM:45","503–504"],["CM:45","504"]]],["duckhunter-george",[["CM:45","503–504"],["CM:45–46","504"]]],["earth",[["CM:50–51","510"]]],["federal-funding-continuous-flow",[["CM:52–53","513"],["CM:52–53","512–513"]]],["ford-alexandrine",[["CM:49","508–509"]]],["general-judgment",[["CM:46","504"]]],["ghostliness",[["CM, Addenda","515–516"]]],["giant-s",[["CM:53","513"]]],["guardian-perpetual",[["CM:53","513"]]],["guardians",[["CM:45","504"]]],["hubbard-street",[["CM:45","503"]]],["hypocrisy",[["CM:48","507"]]],["ideas",[["CM:48","506–507"]]],["januarius-ohiggins",[["CM:48","507"]]],["journal",[["CM:45","503"]]],["last-judgement",[["CM:46","504"]]],["life",[["CM:48–50","507–510"]]],["mcsorley-josephine",[["CM:47","506"]]],["ohiggins-januarius",[["CM:48","507"],["CM:48–49","507–508"]]],["old-dogs-lying-in-the-sun",[["CM:50–51","510"]]],["prescott-newton",[["CM:45","503"],["CM:47–48","506–507"],["CM, Addenda","515"]]],["questions-382-383-baltimore-catechism",[["CM:51","511"]]],["remember-it",[["CM:52","512"],["CM:52–53","512–513"]]],["the-baltimore-catechism",[["CM:51","511"]]],["underground-eagle",[["CM:47","506"]]],["wiper-the-giant",[["CM:53","513–514"]]]]);

function caseyPageNote(entry) {
    const pages = caseyReferences.get(generateSlug(entry.name));
    if (!pages) return '';
    const hasPrint = pages.some(([ref]) => ref.startsWith('CM:'));
    const summary = hasPrint ? 'CM print pages provisional. See verified PDF pages.' : 'See the Addenda in the collected PDF.';
    return `<details class="workbench-meta casey-pages" style="margin: .6em 0 0">
        <summary style="cursor:pointer">${summary}</summary>
        <p>References in order of appearance in this entry. Page numbers in the right column refer to the 602-page PDF of <em>More Than Melchisedech</em>.</p>
        <table style="width:100%;text-align:left"><thead><tr><th scope="col">Citation</th><th scope="col">PDF pages</th></tr></thead><tbody>
        ${pages.map(([ref, loc]) => `<tr><td>${escapeHtml(ref)}</td><td>${escapeHtml(loc)}</td></tr>`).join('')}
        </tbody></table></details>`;
}

function renderCitationSection(citations, searchTerms, wrapperClass = 'entry-citations', labelClass = 'citations-label', listClass = 'citations-list') {
    if (!Array.isArray(citations) || citations.length === 0) return '';
    return `
        <div class="${wrapperClass}">
            <div class="${labelClass}">Citations</div>
            <div class="${listClass}">
                ${[...new Set(citations)].map(citation => `
                    <button type="button" class="citation${filterState.citation === citation ? ' is-active' : ''}" data-citation="${escapeHtml(citation)}" data-tooltip="${escapeHtml(decodeCitation(citation))}" title="Focus this citation">
                        ${highlightHtmlContent(escapeHtml(citation), searchTerms)}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function renderRelatedEntries(entry, searchTerms, limit = 6) {
    const related = getRelatedEntries(entry, limit);
    if (!related.length) return '';

    return `
        <div class="related-entries">
            <div class="citations-label">Related Entries</div>
            <div class="related-entry-list">
                ${related.map(item => `
                    <button type="button" class="related-entry-link" data-open-slug="${escapeHtml(item.slug)}" title="Open ${escapeHtml(item.entry.name)}">
                        <span class="related-name">${highlightHtmlContent(renderCmsName(item.entry.name), searchTerms)}</span>
                        <span class="related-meta">${escapeHtml(item.summary)}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function hydrateEntryResearch(entryElement) {
    if (!entryElement) return;
    ensureResearchIndexes();
    const slot = entryElement.querySelector('.entry-research-slot');
    if (!slot || slot.dataset.hydrated === 'true') return;
    const entry = slugToEntry.get(entryElement.dataset.slug);
    if (!entry) return;

    slot.innerHTML = renderRelatedEntries(entry, tokenizeSearch(filterState.search));
    slot.dataset.hydrated = 'true';
}

function updateWorkbenchVisibility() {
    const workbench = document.getElementById('researchWorkbench');
    const citationPanel = document.getElementById('citationSpotlight');
    const comparePanel = document.getElementById('compareWorkbench');
    if (!workbench) return;

    const hasCitation = citationPanel && !citationPanel.hidden;
    const hasCompare = comparePanel && !comparePanel.hidden;
    workbench.hidden = !(hasCitation || hasCompare);
}

function syncCompareButtons() {
    document.querySelectorAll('.compare-toggle').forEach(button => {
        const slug = button.dataset.compareSlug;
        const active = isComparing(slug);
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
        button.textContent = active ? 'Remove from compare' : 'Compare';
    });
}

function focusCitation(citation) {
    if (!citation) return;
    filterState.citation = citation;
    applyFilters();

    const workbench = document.getElementById('researchWorkbench');
    if (workbench) {
        setTimeout(() => workbench.scrollIntoView({ behavior: 'smooth', block: 'start' }), 10);
    }
}

function toggleCompareSlug(slug) {
    if (!slug || !slugToEntry.has(slug)) return;

    if (isComparing(slug)) {
        compareState.slugs = compareState.slugs.filter(currentSlug => currentSlug !== slug);
    } else {
        compareState.slugs = compareState.slugs.filter(currentSlug => currentSlug !== slug);
        compareState.slugs.push(slug);
        if (compareState.slugs.length > 2) {
            compareState.slugs = compareState.slugs.slice(-2);
        }
    }

    renderCompareWorkbench();
    syncCompareButtons();
    syncUrlState();

    if (compareState.slugs.length > 0) {
        const workbench = document.getElementById('researchWorkbench');
        if (workbench) {
            setTimeout(() => workbench.scrollIntoView({ behavior: 'smooth', block: 'start' }), 10);
        }
    }
}

function clearCompareWorkbench() {
    compareState.slugs = [];
    renderCompareWorkbench();
    syncCompareButtons();
    syncUrlState();
}

function renderWorkbenchEntryLink(slug, summary) {
    const entry = slugToEntry.get(slug);
    if (!entry) return '';
    return `
        <button type="button" class="workbench-entry-link" data-open-slug="${escapeHtml(slug)}" title="Open ${escapeHtml(entry.name)}">
            <span class="workbench-entry-name">${renderCmsName(entry.name)}</span>
            ${summary ? `<span class="workbench-entry-meta">${escapeHtml(summary)}</span>` : ''}
        </button>
    `;
}

function renderCitationSpotlight() {
    const panel = document.getElementById('citationSpotlight');
    if (!panel) return;

    const citation = filterState.citation;
    if (!citation) {
        panel.hidden = true;
        panel.innerHTML = '';
        updateWorkbenchVisibility();
        return;
    }

    ensureResearchIndexes();

    const exactSlugs = Array.from(citationToSlugs.get(citation) || []).filter(slug => slugToEntry.has(slug));
    const sourceCode = getSourceCodeFromCitation(citation);
    const sourceLabel = sourceCode ? getSourceLabel(sourceCode) : 'Unknown source';
    const exactSet = new Set(exactSlugs);
    const broaderSourceSlugs = Array.from(sourceToSlugs.get(sourceCode) || [])
        .filter(slug => slugToEntry.has(slug) && !exactSet.has(slug))
        .slice(0, 8);

    panel.hidden = false;
    panel.innerHTML = `
        <div class="workbench-header">
            <div>
                <div class="workbench-kicker">Citation spotlight</div>
                <h2 class="workbench-title">${escapeHtml(citation)}</h2>
                <p class="workbench-subtitle">${escapeHtml(decodeCitation(citation))}</p>
            </div>
            <div class="workbench-actions">
                ${sourceCode ? `<button type="button" class="workbench-btn" data-workbench-action="source-only" data-source="${escapeHtml(sourceCode)}">Keep source only</button>` : ''}
                <button type="button" class="workbench-btn" data-workbench-action="clear-citation">Clear citation</button>
            </div>
        </div>
        <p class="workbench-meta">${exactSlugs.length} ${exactSlugs.length === 1 ? 'entry cites' : 'entries cite'} this exact location. Source: ${escapeHtml(sourceLabel)}.</p>
        <div class="workbench-columns">
            <div class="workbench-column">
                <div class="workbench-section-title">Exact citation matches</div>
                ${exactSlugs.length > 0 ? `<div class="workbench-entry-list">${exactSlugs.map(slug => renderWorkbenchEntryLink(slug, 'Open citation match')).join('')}</div>` : '<div class="workbench-empty">No exact citation matches are available under the current data.</div>'}
            </div>
            <div class="workbench-column">
                <div class="workbench-section-title">More from ${escapeHtml(sourceLabel)}</div>
                ${broaderSourceSlugs.length > 0 ? `<div class="workbench-entry-list">${broaderSourceSlugs.map(slug => renderWorkbenchEntryLink(slug, 'Same source')).join('')}</div>` : `<div class="workbench-empty">No additional ${escapeHtml(sourceLabel)} entries remain outside this exact citation.</div>`}
            </div>
        </div>
    `;

    updateWorkbenchVisibility();
}

function renderCompareCard(entry) {
    const slug = generateSlug(entry.name);
    const meta = getEntryMetaBySlug(slug);
    const sourceSummary = meta.sources.length > 0 ? meta.sources.map(getSourceLabel).join(' · ') : 'No source metadata';

    return `
        <article class="compare-card">
            <div class="compare-card-header">
                <div>
                    <h3 class="compare-card-title">${renderCmsName(entry.name)}</h3>
                    <div class="compare-card-meta">${escapeHtml(sourceSummary)}</div>
                </div>
                ${renderCompareButton(slug)}
            </div>
            <div class="compare-card-body">
                <div class="compare-definition">${linkifyDefinition(entry.definition, entry.name)}</div>
                ${renderTagButtons(entry.tags)}
                ${renderCitationSection(entry.citations, [])}
        ${caseyPageNote(entry)}
            </div>
        </article>
    `;
}

function renderCompareWorkbench() {
    const panel = document.getElementById('compareWorkbench');
    if (!panel) return;

    sanitizeCompareState();
    const entries = compareState.slugs.map(slug => slugToEntry.get(slug)).filter(Boolean);

    if (entries.length === 0) {
        panel.hidden = true;
        panel.innerHTML = '';
        updateWorkbenchVisibility();
        return;
    }

    ensureResearchIndexes();

    const metas = entries.map(entry => getEntryMetaBySlug(generateSlug(entry.name)));
    const sharedTags = metas.length === 2 ? metas[0].tags.filter(tag => metas[1].tags.includes(tag)) : [];
    const sharedSources = metas.length === 2 ? metas[0].sources.filter(source => metas[1].sources.includes(source)).map(getSourceLabel) : [];
    const sharedCitations = metas.length === 2 ? metas[0].citations.filter(citation => metas[1].citations.includes(citation)) : [];
    const summaryBits = [];

    if (sharedTags.length > 0) summaryBits.push(`Shared tags: ${summarizeList(sharedTags, 4)}`);
    if (sharedSources.length > 0) summaryBits.push(`Shared sources: ${summarizeList(sharedSources, 3)}`);
    if (sharedCitations.length > 0) summaryBits.push(`Shared citations: ${summarizeList(sharedCitations, 2)}`);

    panel.hidden = false;
    panel.innerHTML = `
        <div class="workbench-header">
            <div>
                <div class="workbench-kicker">Compare workbench</div>
                <h2 class="workbench-title">${entries.length === 1 ? 'Choose one more entry' : 'Side-by-side comparison'}</h2>
                <p class="workbench-subtitle">${entries.length === 1 ? 'Add another entry from any card, popup, or glossary entry to compare them here.' : 'Use this space to compare definitions, tags, and citations.'}</p>
            </div>
            <div class="workbench-actions">
                <button type="button" class="workbench-btn" data-workbench-action="clear-compare">Clear comparison</button>
            </div>
        </div>
        ${summaryBits.length > 0 ? `<p class="compare-summary">${escapeHtml(summaryBits.join(' · '))}</p>` : ''}
        <div class="compare-grid${entries.length === 1 ? ' single' : ''}">
            ${entries.map(renderCompareCard).join('')}
            ${entries.length === 1 ? '<div class="compare-placeholder">Select another entry and its full definition, tags, and citations will appear here for a direct comparison.</div>' : ''}
        </div>
    `;

    syncCompareButtons();
    updateWorkbenchVisibility();
}

function buildUrlFromState(hashSlug = getCurrentHashSlug()) {
    const params = new URLSearchParams();
    const trimmedSearch = (filterState.search || '').trim();
    if (trimmedSearch) params.set('q', trimmedSearch);
    if (filterState.letter) params.set('letter', filterState.letter);
    if (filterState.source && filterState.source !== 'all') params.set('source', filterState.source);
    if (filterState.citation) params.set('cite', filterState.citation);
    if (filterState.tags.size > 0) params.set('tags', Array.from(filterState.tags).sort().join(','));
    if (compareState.slugs.length > 0) params.set('compare', compareState.slugs.join(','));

    const queryString = params.toString();
    return `${window.location.pathname}${queryString ? `?${queryString}` : ''}${hashSlug ? `#${hashSlug}` : ''}`;
}

function loadStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    filterState.search = (params.get('q') || '').trim();

    const letter = (params.get('letter') || '').toUpperCase();
    filterState.letter = alphabet.includes(letter) ? letter : null;

    const source = (params.get('source') || 'all').trim();
    filterState.source = source === 'all' ? 'all' : (getCanonicalSourceCode(source) || 'all');
    filterState.citation = (params.get('cite') || '').trim();

    filterState.tags = new Set();
    const tagParam = params.get('tags');
    if (tagParam) {
        tagParam
            .split(',')
            .map(tag => tag.trim())
            .filter(Boolean)
            .forEach(tag => filterState.tags.add(tag));
    }

    compareState.slugs = (params.get('compare') || '')
        .split(',')
        .map(slug => resolveFragment(slug.trim()))
        .filter(Boolean);
    sanitizeCompareState();
}

function clearAllFilters() {
    filterState.search = '';
    filterState.letter = null;
    filterState.source = 'all';
    filterState.citation = '';
    filterState.tags.clear();
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    setTagPanelOpen(false);
    applyFilters();
}

function updateActiveFiltersDisplay() {
    const container = document.getElementById('activeFilters');
    const clearButton = document.getElementById('clearFiltersBtn');
    if (!container) return;

    const pills = [];
    const trimmedSearch = (filterState.search || '').trim();
    if (trimmedSearch) {
        pills.push(`<span class="active-filter-tag">Search: “${escapeHtml(trimmedSearch)}” <button type="button" class="remove" data-filter-kind="search">×</button></span>`);
    }
    if (filterState.letter) {
        pills.push(`<span class="active-filter-tag">Letter: ${escapeHtml(filterState.letter)} <button type="button" class="remove" data-filter-kind="letter">×</button></span>`);
    }
    if (filterState.source !== 'all') {
        pills.push(`<span class="active-filter-tag">Source: ${escapeHtml(getSourceLabel(filterState.source))} <button type="button" class="remove" data-filter-kind="source">×</button></span>`);
    }
    if (filterState.citation) {
        pills.push(`<span class="active-filter-tag">Citation: ${escapeHtml(filterState.citation)} <button type="button" class="remove" data-filter-kind="citation">×</button></span>`);
    }
    Array.from(filterState.tags).sort((a, b) => a.localeCompare(b)).forEach(tag => {
        pills.push(`<span class="active-filter-tag">${escapeHtml(tag)} <button type="button" class="remove" data-filter-kind="tag" data-tag="${escapeHtml(tag)}">×</button></span>`);
    });

    if (pills.length === 0) {
        container.innerHTML = '';
        if (clearButton) clearButton.hidden = true;
        return;
    }

    container.innerHTML = pills.join('') + '<button class="clear-all-filters" type="button">Clear All</button>';
    if (clearButton) clearButton.hidden = false;

    container.querySelectorAll('.remove').forEach(button => {
        button.addEventListener('click', () => {
            const kind = button.dataset.filterKind;
            if (kind === 'search') {
                filterState.search = '';
                const searchInput = document.getElementById('searchInput');
                if (searchInput) searchInput.value = '';
            } else if (kind === 'letter') {
                filterState.letter = null;
            } else if (kind === 'source') {
                filterState.source = 'all';
            } else if (kind === 'citation') {
                filterState.citation = '';
            } else if (kind === 'tag' && button.dataset.tag) {
                filterState.tags.delete(button.dataset.tag);
            }
            applyFilters();
        });
    });

    const clearAllButton = container.querySelector('.clear-all-filters');
    if (clearAllButton) {
        clearAllButton.addEventListener('click', clearAllFilters);
    }
}

function renderSearchPreview(searchMeta, searchTerms) {
    if (!searchMeta || (!searchMeta.snippet && (!searchMeta.reasons || searchMeta.reasons.length === 0))) return '';

    const reasonsHtml = Array.isArray(searchMeta.reasons) && searchMeta.reasons.length > 0
        ? `<div class="search-result-meta">${searchMeta.reasons.map(reason => `<span class="search-chip">${highlightHtmlContent(escapeHtml(reason), searchTerms)}</span>`).join('')}</div>`
        : '';

    const snippetHtml = searchMeta.snippet
        ? `<p class="search-snippet"><strong>Best excerpt:</strong> ${highlightHtmlContent(searchMeta.snippetHtml || escapeHtml(searchMeta.snippet), searchTerms)}</p>`
        : '';

    return `<div class="entry-search-preview">${reasonsHtml}${snippetHtml}</div>`;
}

function renderEntryIndexBodyHtml(entry) {
    // Keep the entry's text in HTML while rich research controls remain lazy.
    const citations = (entry.citations || []).map(escapeHtml).join('; ');
    return `<div class="entry-definition">${entry.definition || ''}</div>${citations ? `<p class="entry-citations">${citations}</p>` : ''}`;
}

const relatedEssaySections = new Map();
for (const [slug, link] of [
    ['dirty-five-the', ['lafferty-and-alcohol', 'lant22', 'Lafferty and Alcohol']],
    ['finnegan-john-a-solli', ['lafferty-and-alcohol', 'lant22', 'Lafferty and Alcohol']],
    ['neanderthal-conspiracy-teras-species', ['lafferty-and-alcohol', 'lant22', 'Lafferty and Alcohol']],
    ['bushmaster-joe', ['lafferty-and-alcohol', 'lant22', 'Lafferty and Alcohol']],
    ['the-broadway-oyster-house', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p16', 'Gary K. Wolfe on Lafferty']],
    ['epic', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p25', 'Gary K. Wolfe on Lafferty']],
    ['book-of-life', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p25', 'Gary K. Wolfe on Lafferty']],
    ['duffey-melchisedech', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p27', 'Gary K. Wolfe on Lafferty']],
    ['finnegan-john-a-solli', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p18', 'Gary K. Wolfe on Lafferty']],
    ['finn-mccool', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p18', 'Gary K. Wolfe on Lafferty']],
    ['fingal-the-hero', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p26', 'Gary K. Wolfe on Lafferty']],
    ['carvings', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54n12', 'Gary K. Wolfe on Lafferty']],
    ['homer', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p13', 'Gary K. Wolfe on Lafferty']],
    ['ulysses', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p13', 'Gary K. Wolfe on Lafferty']],
    ['st-louis', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p16', 'Gary K. Wolfe on Lafferty']],
    ['stranahan-patrick-j', ['54-misc-laff-gary-k-wolfe-on-lafferty', 'gw54p18', 'Gary K. Wolfe on Lafferty']],
    ['confession', ['what-terry-carr-saw', 'carr-ref-11', 'What Terry Carr Saw']],
    ['transport-of-finnegan', ['what-terry-carr-saw', 'tc0018', 'What Terry Carr Saw']],
    ['delancy-doll', ['what-terry-carr-saw', 'vtmxn53900', 'What Terry Carr Saw']],
    ['melchisedech', ['51-misc-laff-christmas-on-the-argo', 'xmaspsalm', 'Christmas on the Argo']],
    ['st-brandon', ['51-misc-laff-christmas-on-the-argo', 'xmasduffey', 'Christmas on the Argo']],
    ['land-of-behest', ['51-misc-laff-christmas-on-the-argo', 'xmasrock', 'Christmas on the Argo']],
    ['judas', ['51-misc-laff-christmas-on-the-argo', 'xmascasey', 'Christmas on the Argo']],
    ['szymansky-kasmir-w-casey', ['51-misc-laff-christmas-on-the-argo', 'xmasmaster', 'Christmas on the Argo']],
    ['judas-prophecy', ['51-misc-laff-christmas-on-the-argo', 'xmasprophecy', 'Christmas on the Argo']],
    ['man-of-mystery', ['51-misc-laff-christmas-on-the-argo', 'xmasnames', 'Christmas on the Argo']],
    ['stone-margaret', ['51-misc-laff-christmas-on-the-argo', 'xmasn7', 'Christmas on the Argo']],
    ['willy-jones-island', ['the-cliffs-that-laughed-1966-1968', 'dfil12415mob1', 'Cliffs That Laughed']],
    ['finnegan-john-a-solli', ['the-cliffs-that-laughed-1966-1968', 'd8ftr20320', 'Cliffs That Laughed']],
    ['lewis-don-timothy-lorrigan', ['the-cliffs-that-laughed-1966-1968', 'd8ftr20320', 'Cliffs That Laughed']],
    ['jones-willy-island', ['the-cliffs-that-laughed-1966-1968', '9f1tq100642', 'Cliffs That Laughed']],
    ['santee-charles', ['the-cliffs-that-laughed-1966-1968', '9f1tq100642', 'Cliffs That Laughed']],
    ['casper-robert', ['the-cliffs-that-laughed-1966-1968', '9f1tq100642', 'Cliffs That Laughed']],
    ['p-f-c-timothy-lorrigan', ['the-cliffs-that-laughed-1966-1968', '9f1tq100642', 'Cliffs That Laughed']],
    ['coward-self-described', ['the-cliffs-that-laughed-1966-1968', '9f1tq100642', 'Cliffs That Laughed']],
    ['don-lewis', ['the-cliffs-that-laughed-1966-1968', 'douqo86778', 'Cliffs That Laughed']],
    ['courtois-marie-aka-the-golden-ogress', ['the-cliffs-that-laughed-1966-1968', 'douqo86778', 'Cliffs That Laughed']],
    ['ward-fourteen', ['the-cliffs-that-laughed-1966-1968', 's4hyl126', 'Cliffs That Laughed']],
    ['ti-ignatius', ['the-cliffs-that-laughed-1966-1968', 's4hyl126', 'Cliffs That Laughed']],
    ['amoy', ['the-cliffs-that-laughed-1966-1968', 's4hyl126', 'Cliffs That Laughed']],
    ['county-von-vinger', ['the-cliffs-that-laughed-1966-1968', 's4hyl126', 'Cliffs That Laughed']],
    ['ali', ['the-cliffs-that-laughed-1966-1968', 's4hyl126', 'Cliffs That Laughed']],
    ['jones-willy', ['the-cliffs-that-laughed-1966-1968', 'vvt59122440', 'Cliffs That Laughed']],
    ['duffey-melchisedech', ['the-cliffs-that-laughed-1966-1968', 'busfx130', 'Cliffs That Laughed']],
    ['talisman', ['the-cliffs-that-laughed-1966-1968', 'busfx130', 'Cliffs That Laughed']],
    ['blackmail', ['the-cliffs-that-laughed-1966-1968', 'rxlbw3990', 'Cliffs That Laughed']],
    ['confession', ['the-cliffs-that-laughed-1966-1968', 'rxlbw3990', 'Cliffs That Laughed']],
    ['koch-letitia', ['the-cliffs-that-laughed-1966-1968', 'rxlbw3990', 'Cliffs That Laughed']],
    ['big-house', ['the-cliffs-that-laughed-1966-1968', 'cliffs-cms-note-7', 'Cliffs That Laughed']],
    ['carruthers-mary-catherine', ['the-cliffs-that-laughed-1966-1968', 'cliffs-note-talismans', 'Cliffs That Laughed']],
    ['rattigan-mary-frances-polly-polyglot', ['the-cliffs-that-laughed-1966-1968', 'cliffs-note-talismans', 'Cliffs That Laughed']],
    ['badger-game', ['the-cliffs-that-laughed-1966-1968', 'cliffs-cms-note-11', 'Cliffs That Laughed']],
    ['israel-shirley', ['the-cliffs-that-laughed-1966-1968', 'cliffs-cms-note-11', 'Cliffs That Laughed']],
    ['melchiades-mike', ['the-cliffs-that-laughed-1966-1968', 'cliffs-cms-note-11', 'Cliffs That Laughed']],
    ['joint-account', ['the-cliffs-that-laughed-1966-1968', 'cliffs-cms-note-11', 'Cliffs That Laughed']]
]) {
    if (!relatedEssaySections.has(slug)) relatedEssaySections.set(slug, []);
    relatedEssaySections.get(slug).push(link);
}

function renderRelatedEssayLink(entry) {
    const links = relatedEssaySections.get(generateSlug(entry.name)) || [];
    return links.map(([post, section, title]) =>
        `<p class="entry-definition"><a href="https://www.arriveateasterwine.com/post/${post}#viewer-${section}" target="_blank" rel="noopener noreferrer" style="color:#43777B;text-decoration:none;border-bottom:none">${title}</a></p>`
    ).join('');
}

function renderEntryBodyHtml(entry, searchTerms) {
    return `
        <p class="entry-definition">${highlightHtmlContent(linkifyDefinition(entry.definition, entry.name), searchTerms)}</p>
        ${renderRelatedEssayLink(entry)}
        ${renderEntryTools(entry)}
        ${renderTagButtons(entry.tags)}
        ${renderCitationSection(entry.citations, searchTerms)}
        ${caseyPageNote(entry)}
        <div class="entry-research-slot"></div>
    `;
}

function ensureEntryContent(entryElement, searchTerms = null) {
    if (!entryElement) return;

    const content = entryElement.querySelector('.entry-content');
    if (!content || content.dataset.rendered === 'true') return;

    const entry = slugToEntry.get(entryElement.dataset.slug);
    if (!entry) return;

    const activeSearchTerms = Array.isArray(searchTerms) ? searchTerms : Array.from(new Set(parseSearchQuery(filterState.search).map(clause => clause.value)));
    content.innerHTML = renderEntryBodyHtml(entry, activeSearchTerms);
    content.dataset.rendered = 'true';
    syncCompareButtons();
}

function renderEntryHtml(entry, searchTerms, searchMeta) {
    const slug = generateSlug(entry.name);
    const isExpanded = expandedSlugs.has(slug) || getCurrentHashSlug() === slug;
    const titleHtml = highlightHtmlContent(renderCmsName(entry.name), searchTerms);
    const previewHtml = renderSearchPreview(searchMeta, searchTerms);
    const bodyHtml = isExpanded ? renderEntryBodyHtml(entry, searchTerms) : renderEntryIndexBodyHtml(entry);

    return `
        <article class="entry${isExpanded ? ' expanded' : ''}" id="entry-${slug}" data-slug="${slug}">
            <div class="entry-header" onclick="toggleEntry(this)" onkeydown="handleEntryHeaderKeydown(event, this)" tabindex="0" role="button" aria-expanded="${String(isExpanded)}" aria-controls="entry-content-${slug}">
                <div class="entry-marker"></div>
                <h3 class="entry-title">${titleHtml}</h3>
                <span class="entry-toggle">▼</span>
            </div>
            ${previewHtml}
            <div class="entry-content" id="entry-content-${slug}" data-rendered="${isExpanded ? 'true' : 'false'}">
                ${bodyHtml}
            </div>
        </article>
    `;
}

function renderEntries(entries, options = {}) {
    const main = document.getElementById('entriesContainer');
    const stats = document.getElementById('stats');
    const searchTerms = options.searchTerms || [];
    const searchMetaMap = options.searchMetaMap || new Map();
    const searchActive = searchTerms.length > 0;

    if (stats) {
        stats.innerHTML = `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}${searchActive ? ' <span class="subtle">· sorted by relevance · quotes, tag:, source:, cite:</span>' : ''}`;
    }

    if (!main) return;

    if (entries.length === 0) {
        main.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">📚</div>
                <p class="no-results-text">No entries found matching the current filters.</p>
            </div>
        `;
        return;
    }

    if (searchActive) {
        main.innerHTML = `
            <section id="section-search-results">
                <div class="section-header">
                    <div class="section-letter section-letter-search">Search Results</div>
                </div>
                <div class="entries-list">
                    ${entries.map(entry => renderEntryHtml(entry, searchTerms, searchMetaMap.get(generateSlug(entry.name)))).join('')}
                </div>
            </section>
        `;
    } else {
        const grouped = {};
        entries.forEach(entry => {
            const letter = getFirstLetter(entry.name);
            if (!grouped[letter]) grouped[letter] = [];
            grouped[letter].push(entry);
        });

        const html = Object.keys(grouped).sort().map(letter => `
            <section id="section-${letter}">
                <div class="section-header">
                    <div class="section-letter">${letter}</div>
                </div>
                <div class="entries-list">
                    ${grouped[letter].map(entry => renderEntryHtml(entry, searchTerms, searchMetaMap.get(generateSlug(entry.name)))).join('')}
                </div>
            </section>
        `).join('');

        main.innerHTML = html;
    }

    document.querySelectorAll('.entry.expanded').forEach(hydrateEntryResearch);
    syncCompareButtons();
}

function openPopup(slug, anchor) {
    slug = resolveFragment(slug);
    const entry = slugToEntry.get(slug);
    if (!entry) return;

    let overlay = document.getElementById('popupOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'popupOverlay';
        overlay.className = 'popup-overlay';
        overlay.innerHTML = '<div class="popup-stack" id="popupStack"></div>';
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) closeAllPopups();
        });
        document.body.appendChild(overlay);
    }

    popupStack.forEach((card, index) => {
        card.classList.add('stacked');
        card.style.transform = `scale(${0.95 - (popupStack.length - index) * 0.03}) translateY(${-(popupStack.length - index) * 15}px)`;
        card.style.opacity = 0.7 - (popupStack.length - index) * 0.15;
    });

    const searchTerms = tokenizeSearch(filterState.search);
    const card = document.createElement('div');
    card.className = 'popup-card';
    card.style.zIndex = 1000 + popupStack.length;
    card.setAttribute('tabindex', '-1');

    const citationsHtml = renderCitationSection(entry.citations, searchTerms, 'popup-citations', 'popup-citations-label', 'popup-citations-list') + caseyPageNote(entry);
    const relatedHtml = renderRelatedEntries(entry, searchTerms);

    card.innerHTML = `
        ${popupStack.length > 0 ? `<div class="popup-depth-indicator">Depth: ${popupStack.length + 1}</div>` : ''}
        <div class="popup-header">
            <h3 class="popup-title">${highlightHtmlContent(renderCmsName(entry.name), searchTerms)}</h3>
            <div class="popup-actions">
                ${renderCompareButton(generateSlug(entry.name))}
                ${popupStack.length > 0 ? '<button class="popup-back" type="button" onclick="closePopup()">← Back</button>' : ''}
                <button class="popup-close" type="button" onclick="closePopup()" title="Close (Esc)">×</button>
            </div>
        </div>
        <div class="popup-body">
            <div class="popup-definition">${highlightHtmlContent(linkifyDefinition(entry.definition, entry.name), searchTerms)}</div>
            ${renderTagButtons(entry.tags)}
            ${citationsHtml}
            ${relatedHtml}
        </div>
    `;

    card.__popupAnchor = normalizePopupAnchor(anchor);
    document.getElementById('popupStack').appendChild(card);
    popupStack.push(card);
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
        positionPopupCard(card, card.__popupAnchor);
        syncCompareButtons();
        card.focus();
    });
}

function toggleEntry(header, updateHash = true) {
    const entry = header.closest('.entry');
    if (!entry) return;

    const slug = entry.dataset.slug;
    const isExpanding = !entry.classList.contains('expanded');
    entry.classList.toggle('expanded', isExpanding);
    header.setAttribute('aria-expanded', String(isExpanding));

    if (isExpanding) {
        ensureEntryContent(entry);
        expandedSlugs.add(slug);
        hydrateEntryResearch(entry);
    } else {
        expandedSlugs.delete(slug);
    }

    if (updateHash) {
        const nextHash = isExpanding ? slug : (getCurrentHashSlug() === slug ? '' : getCurrentHashSlug());
        syncUrlState(nextHash);
    }
}

async function handleHashNavigation() {
    const hash = getCurrentHashSlug();
    if (!hash) return;

    const entry = document.getElementById('entry-' + hash);
    if (!entry) return;

    const header = entry.querySelector('.entry-header');
    entry.classList.add('expanded');
    ensureEntryContent(entry);
    expandedSlugs.add(hash);
    hydrateEntryResearch(entry);
    if (header) header.setAttribute('aria-expanded', 'true');

    // Keep this layout stable after landing as well as during the jump.
    // Restoring content-visibility would shrink earlier sections again.
    document.getElementById('entriesContainer').classList.add('hash-navigation');
    if (document.fonts) await document.fonts.ready;

    requestAnimationFrame(() => {
        if (getCurrentHashSlug() !== hash || !entry.isConnected) return;
        const controls = document.querySelector('.controls');
        const stickyControls = controls && getComputedStyle(controls).position === 'sticky';
        const headerOffset = (stickyControls ? controls.getBoundingClientRect().height : 0) + 16;
        const elementPosition = entry.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        if (!window.aaeArgoTarget?.(entry)) window.scrollTo({ top: Math.max(0, offsetPosition), behavior: 'instant' });
    });
}

function applyFilters() {
    const searchClauses = parseSearchQuery(filterState.search);
    const searchTerms = Array.from(new Set(searchClauses.map(clause => clause.value)));
    const rankedEntries = [];
    const searchMetaMap = new Map();

    allEntries.forEach(entry => {
        if (filterState.letter && getFirstLetter(entry.name) !== filterState.letter) {
            return;
        }

        if (filterState.source !== 'all') {
            const hasMatchingSource = (entry.citations || []).some(citation => getSourceCodeFromCitation(citation) === filterState.source);
            if (!hasMatchingSource) return;
        }

        if (filterState.citation) {
            const hasExactCitation = (entry.citations || []).includes(filterState.citation);
            if (!hasExactCitation) return;
        }

        if (filterState.tags.size > 0) {
            const entryTags = entry.tags || [];
            for (const tag of filterState.tags) {
                if (!entryTags.includes(tag)) return;
            }
        }

        const matchInfo = getSearchMatchInfo(entry, searchClauses);
        if (!matchInfo.matches) return;

        const slug = generateSlug(entry.name);
        searchMetaMap.set(slug, matchInfo);
        rankedEntries.push({ entry, score: matchInfo.score });
    });

    rankedEntries.sort((a, b) => {
        if (searchClauses.length > 0 && b.score !== a.score) {
            return b.score - a.score;
        }
        return a.entry.name.localeCompare(b.entry.name, undefined, { sensitivity: 'base' });
    });

    renderEntries(rankedEntries.map(item => item.entry), { searchTerms, searchMetaMap });
    renderCitationSpotlight();
    renderCompareWorkbench();
    syncControlsFromState();
    syncCompareButtons();
    syncUrlState();
}

document.addEventListener('click', (event) => {
    const compareToggle = event.target.closest('.compare-toggle');
    if (compareToggle) {
        event.preventDefault();
        event.stopPropagation();
        toggleCompareSlug(compareToggle.dataset.compareSlug);
        return;
    }

    const citationButton = event.target.closest('.citation[data-citation]');
    if (citationButton) {
        event.preventDefault();
        event.stopPropagation();
        focusCitation(citationButton.dataset.citation);
        return;
    }

    const workbenchAction = event.target.closest('[data-workbench-action]');
    if (workbenchAction) {
        event.preventDefault();
        const action = workbenchAction.dataset.workbenchAction;
        if (action === 'clear-citation') {
            filterState.citation = '';
            applyFilters();
        } else if (action === 'source-only') {
            filterState.source = workbenchAction.dataset.source === 'all' ? 'all' : (getCanonicalSourceCode(workbenchAction.dataset.source) || 'all');
            filterState.citation = '';
            applyFilters();
        } else if (action === 'clear-compare') {
            clearCompareWorkbench();
        }
        return;
    }

    const openSlugButton = event.target.closest('[data-open-slug]');
    if (openSlugButton) {
        event.preventDefault();
        event.stopPropagation();
        openPopup(openSlugButton.dataset.openSlug, event);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const colophonCount = document.getElementById('colophonCount'); if (colophonCount) colophonCount.textContent = glossaryData.length.toLocaleString();
    loadStateFromUrl();
    populateSourceFilter();
    initLetterNav();
    initSearch();
    initTagFilters();

    const sourceSelect = document.getElementById('bookFilter');
    if (sourceSelect) {
        sourceSelect.addEventListener('change', (event) => {
            filterByBook(event.target.value);
        });
    }

    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }

    applyFilters();
    handleHashNavigation();
    syncControlsFromState();
    scheduleIdleIndexWarmup();

    window.addEventListener('hashchange', handleHashNavigation);

    document.addEventListener('click', (event) => {
        const xrefLink = event.target.closest('a.xref');
        if (xrefLink) {
            event.preventDefault();
            event.stopPropagation();
            const href = xrefLink.getAttribute('href');
            if (href && href.startsWith('#')) {
                openPopup(href.slice(1), event);
            }
            return;
        }

        const entryTag = event.target.closest('.entry-tag');
        if (entryTag) {
            event.preventDefault();
            toggleTagFilter(entryTag.dataset.tag, { forceAdd: true, forceOpen: true });
            const tagSection = document.querySelector('.tag-filter-section');
            if (tagSection) {
                tagSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });


    window.addEventListener('resize', repositionPopups);

    document.addEventListener('keydown', (event) => {
        const target = event.target;
        const isTypingTarget = target && (
            target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.isContentEditable
        );

        if ((event.key === '/' && !isTypingTarget) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
            event.preventDefault();
            const input = document.getElementById('searchInput');
            if (input) {
                input.focus();
                input.select();
            }
            return;
        }

        if (event.key === 'ArrowDown' && target && target.id === 'searchInput') {
            const firstHeader = document.querySelector('.entry-header');
            if (firstHeader) {
                event.preventDefault();
                firstHeader.focus();
            }
            return;
        }

        if (event.key === 'Escape' && popupStack.length > 0) {
            closePopup();
            return;
        }

        if (event.key === 'Escape' && isTypingTarget && target.id === 'searchInput' && target.value) {
            target.value = '';
            filterState.search = '';
            applyFilters();
        }
    });
});

    
// Reading within the Wix page. The standalone document keeps its own controls.
(() => {
'use strict';
if (window===parent || !window.ResizeObserver || window.aaePageReader) return;
const origin='https://www.arriveateasterwine.com', root=document.documentElement;
const send=(op,val)=>parent.postMessage({type:'aae-content-1',op,val},origin);
let enabled=false, started=false, lastSize=0, pageY=0, onView, onCommand, onMode, anchor;
const css=s=>{const style=document.createElement('style');style.textContent=s;document.head.append(style)};
function measure(){
  if(!enabled)return;
  const h=Math.max(250,Math.ceil(document.body.getBoundingClientRect().height)+2);
  if(lastSize!==h){lastSize=h;send('size',h)}
}
function jump(y){
 if(enabled&&Number.isFinite(y)){measure();send('jump',Math.max(0,y))}
}
const api={active:()=>enabled,measure,css,jump,send,command:fn=>onCommand=fn,onView:fn=>onView=fn,onMode:fn=>onMode=fn};
function remember(at){
 const el=document.elementFromPoint(innerWidth*.42,at+20);
 const row=el?.closest('.entry,.letter-section,.work-row,.completion-entry,tr,article,section,main');
 if(row)anchor={el:row,delta:row.getBoundingClientRect().top-at};
}
addEventListener('scroll',()=>{if(started&&!enabled&&innerHeight<6000)remember(0)},{passive:true});
function mode(full,y){
 if(started&&enabled===!full)return;
 const old=started;
 if(old&&!full&&innerHeight<6000)remember(0);
 if(old&&full&&y<5)anchor=null;
 enabled=!full;lastSize=0;
 root.classList.toggle('aaeFlow',enabled);
 if(!started){
   started=true;
   css(`
    html.aaeFlow,html.aaeFlow body{height:auto!important;min-height:0!important;max-height:none!important;scroll-behavior:auto!important;overflow-anchor:none}
    html.aaeFlow{overflow:hidden!important;overflow:clip!important;scrollbar-width:none}
    html.aaeFlow body{display:flow-root!important;margin-block:0!important}
    html.aaeFlow main::after{content:none!important}
    html.aaeFlow .entry,html.aaeFlow .letter-section{scroll-margin-top:64px}
    html.aaeFlow :focus-visible{scroll-margin-block:64px 12px}
   `);
   setup(api);
   new ResizeObserver(measure).observe(document.body);
   document.fonts?.ready.then(measure);
   window.addEventListener('pageshow',()=>{lastSize=0;measure()});
 }
 onMode?.(enabled);
 if(enabled){window.scrollTo({top:0,behavior:'instant'});measure()}
 if(old&&anchor?.el.isConnected){
   const a=anchor;requestAnimationFrame(()=>{const dest=a.el.getBoundingClientRect().top+scrollY-a.delta;
    if(enabled)jump(dest);else window.scrollTo({top:dest,behavior:'instant'})});
 }
}
function start(){
 addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==origin||e.data?.type!=='aae-layout-1')return;
  const {op,val}=e.data;
  if(op==='init'||op==='full'){
    const init=!started;
    mode(!!val.full,val.y||0);
    if(op==='init'&&enabled){lastSize=0;measure();onCommand?.(init?'initial':'repeat',val.hash)}
    return;
  }
  if(!enabled)return;
  if(op==='view'){
    if(!Number.isFinite(val?.y)||!Number.isFinite(val?.h))return;
    pageY=val.y;
    if(val.h>30)remember(pageY);
    root.style.setProperty('--aae-y',val.y+'px');
    root.style.setProperty('--aae-h',val.h+'px');
    onView?.(val);
  }else onCommand?.(op,val);
 });
 send('ready');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
function setup(api){
 const root=document.documentElement,one=s=>document.querySelector(s);
 const concepts=!!one('#alpha-view'),argo=!!one('#entriesContainer'),cos=!concepts&&!argo;
 const input=one(concepts?'#search':'#searchInput');
 if(!concepts){
   const h=one('body>header');
   if(h){
    const d=document.createElement('details'), summary=document.createElement('summary');
    d.className='aae-intro-note';summary.textContent=argo?'Epigraph':'About the Coscuin Chronicles';
    h.before(d);d.append(summary,h);
   }
 }
 const stat=one(concepts?'#result-count':'#stats');
 let open=false, previous='', timer;
 api.css(`
  html.aaeFlow:not(.aaeBrowse) body>:is(header,nav,.tag-filter-section,.aae-intro-note),
  html.aaeFlow :is(header,nav) :is(.search-box,.search-container),html.aaeFlow .return-to-top{display:none!important}
  .aae-intro-note summary{font:400 14px/1.4 Poppins,Arial,sans-serif;color:#305e62;margin:0 18px;padding:12px 0;cursor:pointer}
  .aae-intro-note header{position:relative!important}
  html.aaeFlow :is(.entry,.entry-content){animation:none!important}
  html.aaeFlow body>:is(header,nav){position:relative!important;top:auto!important;min-height:0!important;margin-bottom:0;padding-block:10px}
  html.aaeFlow body>main{padding-block-start:14px;margin-block-start:0}
  html.aaeFlow body>nav:has(.work-filter){grid-template-columns:minmax(0,1fr);gap:10px}
  html.aaeFlow .letter-nav,html.aaeFlow nav.alpha-bar{flex-wrap:wrap!important;justify-content:flex-start!important;overflow:visible!important}
  html.aaeFlow .controls .letter-nav{flex-basis:100%}
  html.aaeFlow .entry,html.aaeFlow .letter-section,html.aaeFlow .work-group{scroll-margin-top:62px}
  html.aaeFlow body>.popup-overlay{position:fixed;top:var(--aae-y,0px)!important;bottom:auto!important;height:var(--aae-h,500px)!important}
  html.aaeFlow .popup-stack>.popup-card{top:10px!important;left:0!important;right:0!important;margin-inline:auto;max-height:calc(var(--aae-h,500px) - 20px)!important;max-width:calc(100% - 20px)}
  html.aaeFlow .float-box{max-height:calc(var(--aae-h,500px) - 18px)!important;max-width:calc(100% - 16px)!important;overflow:auto;overscroll-behavior:contain}
  html.aaeFlow .float-box-body{overscroll-behavior:contain}
  html.aaeFlow .popup-body{overflow:auto;overscroll-behavior:contain}
  html.aaeFlow .tag-filter-panel{max-height:none}
  html.aaeFlow .index-options{margin-top:6px}
  html.aaeFlow .tag-filter-section{padding-block:8px}
  html.aaeFlow .search-shortcut-hint{display:none}
  @media(max-width:540px){
   html.aaeFlow .view-toggle{flex-wrap:wrap}
   html.aaeFlow .letter-nav :is(a,button),html.aaeFlow .alpha-bar a{min-width:39px;flex:1 0 39px;min-height:42px}
   html.aaeFlow .filter-bar{flex-wrap:wrap}
  }
  html:not(.aaeFlow) body>:is(header,nav.controls,nav:has(.work-filter)){position:relative!important;top:auto!important}
 `);
 function state(reset=false){
   if(!api.active())return;
   let count=stat?stat.textContent.split(' ·')[0].trim():document.querySelectorAll('main .entry:not(.hidden)').length+' entries';
   const data={query:input.value,count,open};
   if(reset||previous!==JSON.stringify(data)){previous=JSON.stringify(data);api.send('state',{...data,reset})}
 }
 function panel(show,reset=false){
   open=show;root.classList.toggle('aaeBrowse',show);
   state(reset);api.measure();
 }
 function target(el){
   if(!api.active()||!el?.isConnected||!el.getClientRects().length)return;
   panel(false);
   api.jump(el.getBoundingClientRect().top+window.scrollY-10);
 }
 function follow(value){
   if(!value||!api.active()||!/^#[a-z0-9_#%-]+$/i.test(value))return;
   let id;
   try{id=decodeURIComponent(value.replace(/^#/,''))}catch{return}
   if(!id||id.length>350)return;
   const el=document.getElementById(id)||document.getElementById('entry-'+id);
   if(el && !el.matches('article.entry,.entry,.letter-section,.work-group,.work-row,section[id^="section-"]'))return;
   if(argo&&el){
     if(!el.classList.contains('expanded'))el.querySelector('.entry-header')?.click();
     target(el);
   }else if(concepts&&(el||['thematic','alphabetical','by-work'].includes(id))){
     if(location.hash!==value){history.replaceState(null,'',value);dispatchEvent(new Event('hashchange'))}
     else if(el)target(el);
   }else if(cos&&el)target(el);
 }
 api.command((op,val)=>{
  if(op==='query'&&typeof val==='string'){
   input.value=val;input.dispatchEvent(new Event('input',{bubbles:true}));
   if(cos)window.searchEntries();
   panel(false,true);
   clearTimeout(timer);timer=setTimeout(()=>{state(true);api.measure()},argo?230:10);
  }else if(op==='browse')panel(!!val);
  else if(op==='results'){panel(false,true);api.jump(0)}
  else if(op==='initial'||op==='hash'){
   const hash=val||(op==='initial'?location.hash:'');
   if(hash)document.fonts.ready.then(()=>requestAnimationFrame(()=>follow(hash)));
   state(true);
  }
 });
 api.onMode(active=>{if(active){previous='';state()}});
 if(stat)new MutationObserver(()=>state()).observe(stat,{childList:true,subtree:true,characterData:true});
 document.addEventListener('keydown',e=>{
   if(!api.active()||e.target.matches('textarea,input,select,[contenteditable=true]'))return;
   if(e.key==='Escape'&&open){panel(false);api.send('focus')}
   if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();api.send('focus')}
 });
 document.addEventListener('change',e=>{
   if(api.active()&&e.target.matches('#bookFilter,#workSelect')){state(true);api.measure()}
 });
 document.addEventListener('click',e=>{
   if(!api.active())return;
   const hit=s=>e.target.closest(s);
   if(cos&&hit('.letter-nav a')&&!e.ctrlKey&&!e.metaKey){
     const id=hit('a').hash.slice(1),el=document.getElementById(id);
     if(!el)return;
     e.preventDefault();
     if(!el.getClientRects().length){
       input.value='';one('#workSelect').value='all';window.filterByWork();one('.filter-btn[data-filter=all]').click();
     }
     history.replaceState(null,'','#'+id);target(el);return;
   }
   if(argo&&hit('.entry-tag')){panel(true,true);api.jump(0);return}
   if(hit('.letter-btn,.filter-btn,.view-toggle button,.reading-controls button,.toggle-btn,.alpha-link,#work-nav a,#back-work')){
     if(hit('[aria-disabled=true]'))return;
     panel(false,true);
     if(!hit('.alpha-link,#work-nav a,#back-work'))api.jump(0);
   }
   if(hit('.tag-btn,.active-filters button,.clear-all-filters'))requestAnimationFrame(()=>state(true));
 });
 if(cos){
   addEventListener('hashchange',()=>follow(location.hash));
   // Set the initial position, then preserve any drag offset.
   let lastY=0;
   const place=(el,delta)=>{el.style.top=Math.max(pageY+6,Math.min(parseFloat(el.style.top||0)+delta,pageY+Math.max(6,parseFloat(root.style.getPropertyValue('--aae-h'))-el.offsetHeight-8)))+'px'};
   api.onView(({y})=>{document.querySelectorAll('.float-box').forEach(el=>place(el,y-lastY));lastY=y});
   new MutationObserver(ms=>{if(api.active())for(const m of ms)for(const el of m.addedNodes)if(el.matches?.('.float-box'))place(el,pageY-70)}).observe(document.body,{childList:true});
 }
 if(concepts)window.aaeConceptTarget=el=>{if(!api.active())return false;if(el.id==='main')api.jump(0);else target(el);return true};
 if(argo)window.aaeArgoTarget=el=>{if(!api.active())return false;target(el);return true};
}

})();

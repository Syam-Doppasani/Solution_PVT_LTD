// Comprehensive automated SEO verification script for WhiteSea Labs
const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

async function runSeoTests() {
  console.log(`\n=================================================`);
  console.log(`🚀 Starting Full SEO Verification on: ${BASE_URL}`);
  console.log(`=================================================\n`);

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Robots.txt
  console.log(`\n--- 1. Testing /robots.txt ---`);
  try {
    const res = await fetch(`${BASE_URL}/robots.txt`);
    assert(res.status === 200, `HTTP status 200 (Got ${res.status})`);
    const text = await res.text();
    assert(/user-agent:\s*\*/i.test(text), "Declares User-Agent: *");
    assert(text.includes("Disallow: /admin"), "Disallows /admin directory");
    assert(text.includes("GPTBot") && text.includes("ClaudeBot"), "Includes AI crawler directives (GPTBot, ClaudeBot)");
    assert(text.includes("sitemap.xml"), "Points to sitemap.xml");
  } catch (err) {
    assert(false, `robots.txt request failed: ${err.message}`);
  }

  // 2. Sitemap.xml
  console.log(`\n--- 2. Testing /sitemap.xml ---`);
  try {
    const res = await fetch(`${BASE_URL}/sitemap.xml`);
    assert(res.status === 200, `HTTP status 200 (Got ${res.status})`);
    const xml = await res.text();
    assert(xml.includes("<urlset") && xml.includes("</urlset>"), "Valid XML urlset structure");
    const requiredUrls = ["/", "/about", "/services", "/our-work", "/why-us", "/book-a-call"];
    for (const path of requiredUrls) {
      assert(xml.includes(`https://whitesealabs.com${path === "/" ? "" : path}`), `Sitemap indexes ${path}`);
    }
    assert(xml.includes("<changefreq>"), "Contains changefreq directives");
    assert(xml.includes("<priority>"), "Contains priority directives");
  } catch (err) {
    assert(false, `sitemap.xml request failed: ${err.message}`);
  }

  // 3. llms.txt & llms-full.txt
  console.log(`\n--- 3. Testing /llms.txt & /llms-full.txt ---`);
  try {
    const resLlms = await fetch(`${BASE_URL}/llms.txt`);
    assert(resLlms.status === 200, `/llms.txt status 200 (Got ${resLlms.status})`);
    const textLlms = await resLlms.text();
    assert(textLlms.includes("# WhiteSea Labs"), `/llms.txt contains WhiteSea Labs header`);

    const resFull = await fetch(`${BASE_URL}/llms-full.txt`);
    assert(resFull.status === 200, `/llms-full.txt status 200 (Got ${resFull.status})`);
    const textFull = await resFull.text();
    assert(textFull.includes("WhiteSea Labs — Complete LLM Reference"), `/llms-full.txt contains complete reference`);
  } catch (err) {
    assert(false, `llms.txt request failed: ${err.message}`);
  }

  // 4. Page by Page Metadata, Canonical, and H1 checks
  const pages = [
    { path: "/", name: "Homepage", canonical: "/" },
    { path: "/about", name: "About Us", canonical: "/about" },
    { path: "/services", name: "Services", canonical: "/services" },
    { path: "/our-work", name: "Our Work", canonical: "/our-work" },
    { path: "/why-us", name: "Why Us", canonical: "/why-us" },
    { path: "/book-a-call", name: "Book A Call", canonical: "/book-a-call" },
  ];

  for (const page of pages) {
    console.log(`\n--- 4. Testing ${page.name} (${page.path}) ---`);
    try {
      const res = await fetch(`${BASE_URL}${page.path}`);
      assert(res.status === 200, `HTTP status 200 (Got ${res.status})`);

      const html = await res.text();

      // Check single H1
      const h1Matches = html.match(/<h1[\s>]/gi) || [];
      assert(h1Matches.length === 1, `Exactly ONE <h1> tag found (Got ${h1Matches.length})`);

      // Check title
      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      assert(titleMatch && titleMatch[1].length > 10, `Title present: "${titleMatch ? titleMatch[1] : 'NONE'}"`);

      // Check meta description
      const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
                        html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
      assert(descMatch && descMatch[1].length > 20, `Meta description present (${descMatch ? descMatch[1].slice(0, 50) + '...' : 'NONE'})`);

      // Check canonical
      const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
                             html.match(/<link[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
      assert(canonicalMatch && canonicalMatch[1].includes(page.canonical), `Canonical link present: ${canonicalMatch ? canonicalMatch[1] : 'NONE'}`);

      // Check OpenGraph image
      const ogImageMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i) ||
                           html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
      assert(ogImageMatch && ogImageMatch[1].includes("og-image"), `og:image present: ${ogImageMatch ? ogImageMatch[1] : 'NONE'}`);
    } catch (err) {
      assert(false, `${page.name} test failed: ${err.message}`);
    }
  }

  // 5. JSON-LD Schema on Homepage
  console.log(`\n--- 5. Testing Structured Data (JSON-LD) ---`);
  try {
    const res = await fetch(`${BASE_URL}/`);
    const html = await res.text();
    const jsonLdBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    assert(jsonLdBlocks.length > 0, `JSON-LD scripts found (Found ${jsonLdBlocks.length} block(s))`);

    let foundOrg = false;
    let foundServicesCount = 0;
    let foundFaq = false;
    let foundBreadcrumbs = false;

    for (const block of jsonLdBlocks) {
      try {
        const parsed = JSON.parse(block[1]);
        if (parsed["@type"] === "Organization" || (Array.isArray(parsed["@type"]) && parsed["@type"].includes("Organization"))) {
          foundOrg = true;
          if (parsed.hasOfferCatalog?.itemListElement) {
            foundServicesCount = parsed.hasOfferCatalog.itemListElement.length;
          }
        }
        if (parsed["@type"] === "FAQPage") foundFaq = true;
        if (parsed["@type"] === "BreadcrumbList") foundBreadcrumbs = true;
      } catch (e) {
        // block parsing error
      }
    }

    assert(foundOrg, `Organization / ProfessionalService schema present`);
    assert(foundServicesCount === 10, `All 10 services catalog items cataloged in schema (Found ${foundServicesCount})`);
    assert(foundFaq, `FAQPage schema present`);
    assert(foundBreadcrumbs, `BreadcrumbList schema present`);
  } catch (err) {
    assert(false, `JSON-LD test failed: ${err.message}`);
  }

  // 6. Admin noindex Isolation
  console.log(`\n--- 6. Testing Admin /admin noindex isolation ---`);
  try {
    const res = await fetch(`${BASE_URL}/admin`);
    const html = await res.text();
    const hasNoIndex = html.includes('noindex') || html.includes('nofollow') || res.headers.get('x-robots-tag')?.includes('noindex');
    assert(hasNoIndex, `Admin area is protected with noindex/nofollow directive`);
  } catch (err) {
    assert(false, `Admin noindex test failed: ${err.message}`);
  }

  // 7. Security Headers Check
  console.log(`\n--- 7. Testing HTTP Security Headers ---`);
  try {
    const res = await fetch(`${BASE_URL}/`);
    const hsts = res.headers.get("strict-transport-security");
    const nosniff = res.headers.get("x-content-type-options");
    const frameOptions = res.headers.get("x-frame-options");
    const referrer = res.headers.get("referrer-policy");

    assert(Boolean(hsts), `Strict-Transport-Security header present (${hsts || 'missing in dev server mode'})`);
    assert(Boolean(nosniff), `X-Content-Type-Options: nosniff present (${nosniff || 'missing in dev server mode'})`);
    assert(Boolean(frameOptions), `X-Frame-Options present (${frameOptions || 'missing in dev server mode'})`);
    assert(Boolean(referrer), `Referrer-Policy present (${referrer || 'missing in dev server mode'})`);
  } catch (err) {
    assert(false, `Security headers test failed: ${err.message}`);
  }

  console.log(`\n=================================================`);
  console.log(`🎯 Test Summary: ${passed} PASSED, ${failed} FAILED`);
  console.log(`=================================================\n`);

  process.exit(failed > 0 ? 1 : 0);
}

runSeoTests();

# UnmergedBridge

Prototype extension for a staging wiki. It adds an Unmerged link to the tools menu of signed-in readers viewing a content revision on HTTPS. Opening the link prefills the source URL of a new proposal in the separate app. The user supplies their own words and chooses whether to submit.

1. Copy UnmergedBridge into the wiki extensions directory.
2. In LocalSettings.php add the following lines, replacing the example with the HTTPS root of your test app.

~~~php
wfLoadExtension( 'UnmergedBridge' );
$wgUnmergedBridgeUrl = 'https://unmerged.example.org/';
~~~

3. Verify the extension appears on Special:Version. Sign in and open an ordinary article in a skin with a p-tb tools menu. Choose Unmerged. If using the shared app, enter a separate room key.
4. Check the proposed source contains the viewed revision's oldid, including when viewing an older version. Cancel and confirm nothing was created. Repeat with a fictional proposal, submit and follow the source link back.
5. Verify the tool is absent for anonymous readers. Remove the two configuration lines to disable it.

The bridge passes a revision URL in the fragment, which can appear in browser history. Test only with public fictional material. No page text, cookies or wiki identity are imported. A link is a self-reported reference, not proof of authorship. This version does not write to the wiki, implement single sign-on or embed review controls inside an article. PHP and MediaWiki compatibility need staging verification before use.

# Dallar

Güncel hat `main`. Yeni iş `claude/…` dalında yapılır, bitince `main`'e alınır.

## Silinebilecek eski dallar (23 Aralık 2026)

Aşağıdaki 18 dalın bütün commit'leri `main`'in içinde (`git rev-list main..dal` = 0); silmek iş kaybettirmez.
Claude oturumundan silme ve varsayılan dal değişikliği proxy tarafından reddedildi, ikisi elle yapılmalı:

1. GitHub → Settings → General → Default branch: `main` (şu an `claude/clever-newton-v18p72`).
2. Sonra kendi bilgisayarında:

```sh
git push origin --delete claude/adoring-gauss-ysnvoe claude/blissful-ride-z4rpoj claude/charming-sagan-5orib9 claude/clever-galileo-l4m88f claude/clever-newton-v18p72 claude/exciting-bell-ij51xa claude/focused-bardeen-53pxbe claude/nice-einstein-n8zlwe claude/nice-galileo-xsindl claude/project-thread-09s9v0 claude/project-thread-cxuenw claude/project-thread-fhnjiu claude/project-thread-gnhna9 claude/project-thread-sxj8k3 claude/project-thread-xx6hfg claude/sharp-knuth-5ure3m claude/sharp-volta-6rjhcy claude/vigilant-wright-4nvgsk
```

Geri getirmek için: `git push origin <sha>:refs/heads/<dal>`

| Dal | Son commit | Tarih |
| --- | --- | --- |
| `claude/adoring-gauss-ysnvoe` | `2abefe07205297cca69ea903bbf5787f9b54aed8` | 2026-12-02 |
| `claude/blissful-ride-z4rpoj` | `c7714901524aa31be6a903ca8fd60542581665f2` | 2026-11-24 |
| `claude/charming-sagan-5orib9` | `8b5014af490380d55f9ab1ef98d881ffade6fa16` | 2026-11-09 |
| `claude/clever-galileo-l4m88f` | `42f73e75f6559adabab4fb0bbb26dae53c73720b` | 2026-11-23 |
| `claude/clever-newton-v18p72` | `d3ed516f295044daa5ef63c4e47e72ef84ca3413` | 2026-12-22 |
| `claude/exciting-bell-ij51xa` | `3b454cea0040220258f97c1d50d0083007519613` | 2026-12-11 |
| `claude/focused-bardeen-53pxbe` | `2e1a2f3ec8347e9f9ac71aa1b1d1351cf445854f` | 2026-11-10 |
| `claude/nice-einstein-n8zlwe` | `979ca99b814c2e3b5ff43ac11ce8055c8660f282` | 2026-12-22 |
| `claude/nice-galileo-xsindl` | `d07e9c62183804eef6b27242c0188c6baceb30ca` | 2026-11-17 |
| `claude/project-thread-09s9v0` | `26c93aec71e7f4ba2cee5a77d82f89ddf390e283` | 2026-11-14 |
| `claude/project-thread-cxuenw` | `41fe0936e92760f68b06adbdd39f2d65486fab60` | 2026-11-11 |
| `claude/project-thread-fhnjiu` | `60266d97d4bf24112ee741f8200d9e87187d9e8b` | 2026-11-11 |
| `claude/project-thread-gnhna9` | `40e6a8f53cd8e4e97be3b171cfc458ec64a55903` | 2026-11-13 |
| `claude/project-thread-sxj8k3` | `5b76b10ea47764aeb2ced9d878a83fd4fdb65175` | 2026-11-11 |
| `claude/project-thread-xx6hfg` | `d486ac7a441f81f2671fe187165f563c1edd2f1e` | 2026-11-12 |
| `claude/sharp-knuth-5ure3m` | `bb7655c7ef8d9454aa27e706f5d45bbda51dfb85` | 2026-12-17 |
| `claude/sharp-volta-6rjhcy` | `d3ed516f295044daa5ef63c4e47e72ef84ca3413` | 2026-12-22 |
| `claude/vigilant-wright-4nvgsk` | `6a67105a11563ff2adcd7e6deb30c8443b944814` | 2026-12-06 |

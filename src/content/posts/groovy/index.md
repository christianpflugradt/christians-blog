---
title: "Groovy"
date: 2021-07-18T23:59:00
updated: 2021-08-06T10:54:56
category: "programmiersprachen"
tags: []
description: "Groovy ist eine optional typisierte Programmiersprache auf der Java-Plattform und unterstützt objektorientierte, prozedurale, funktionale und aspektorientierte Programmierung. …"
image: "./Untitled-design1-1.jpg"
---

Groovy ist eine optional typisierte Programmiersprache auf der Java-Plattform und unterstützt objektorientierte, prozedurale, funktionale und aspektorientierte Programmierung. *James Strachan* kündigte Groovy im Jahr 2003 an. 2004 wurde die Sprache im JSR 241 (*Java Specification Request*) standardisiert. Die Version 1.0 erschien im Jahr 2007, *Strachan* hatte das Projekt jedoch kurz zuvor wieder verlassen.

Groovy wurde im Jahr 2008 von *SpringSource* aufgekauft, dem Unternehmen der Gründer des *Spring Frameworks*. Seit 2009 gehört *SpringSource* zu *VMware*, die wiederum mit *Dell EMC* 2012 das Joint Venture *Pivotal Software* gründeten, welches bis 2015 Sponsor von Groovy war.

Groovy ist seit 2015 ein Projekt der *Apache Software Foundation* (*ASF*).

## Alleinstellungsmerkmale

*James Strachan* hat einem Blogbeitrag aus dem Jahr 2003 nach Groovy aus der Motivation heraus entwickelt, den zeitlichen Aufwand für das Schreiben von Unit-Tests und Skripten in [Java](/programmiersprachen/java/) zu verringern. Die Sprache sollte weitestgehend mit [Java](/programmiersprachen/java/) kompatibel sein, sowohl statische als auch dynamische Typisierung bieten und dabei die Vorteile dynamischer Skriptsprachen wie [Python](/programmiersprachen/python/) und [Ruby](/programmiersprachen/ruby/) nutzen, um deutlich schlankeren Code schreiben zu können und die Produktivität zu erhöhen.

Groovy ist eine Sprache, die auf der Java-Plattform läuft, mit [Java](/programmiersprachen/java/)-Code interagieren kann und mit der sich viele Anforderungen mit weniger Code umsetzen lassen, als es mit [Java](/programmiersprachen/java/) möglich ist.

## Einsatzbereiche

Groovy ist die Standard-Skriptsprache in Jenkins und JMeter. Gradle ist in Groovy (und [Java](http://java)) geschrieben und bildet die Konfiguration als ausführbares Gradle-Skript ab. Grails, angelehnt an [Ruby](/programmiersprachen/ruby/) on Rails, ist ein Webframework für Groovy.

Laut der Groovy-Webseite setzen unter anderem folgende Unternehmen intern Groovy ein: Airbus, Best Buy, Cisco, Google, IBM, Linkedin, MasterCard, Nestle, Netflix, Oracle, Sky, Sony, Vodafone, Wallmart.

## Pros

Groovy ist eine leicht zu erlernende, sehr flexible Programmiersprache mit fast uneingeschränkter Interoperabilität zu [Java](http://java). Populäre [Java](http://java)-Frameworks wie *Spring* und *Hibernate* können problemlos in Groovy eingesetzt werden.

Groovy bietet native Arrays und Maps (assoziative Arrays), Ranges und reguläre Ausdrücke. Groovy beherrscht Multi-Line-Strings, *String Interpolation*, *Lambdas* und erlaubt eine einfache Handhabung von *BigDecimals*. Groovy ermöglicht *Monkeypatching* und kann Getter und Setter implizit erzeugen. Groovy kennt Default-Parameter und die Typangabe kann bei Methodenparametern und Rückgabewerten entfallen. Traits, Interfaces mit Zustand, sind ein weiteres Feature von Groovy. Der *Safety-Operator* kann den Zugriff auf Felder und Methoden gegen *Null Pointer Exceptions* absichern. Support für verschiedene Markup-Sprachen, wie HTML und XML, ist Teil der Standardbibliothek.

Analog zu [Ruby](/programmiersprachen/ruby/) erlaubt auch Groovy das Weglassen der runden Klammern und Punkte unter bestimmten Umständen, wodurch die Sprache zur Entwicklung *domänenspezifischer Sprachen* (DSL) sehr gut geeignet ist.

## Cons

Groovy läuft auf der JVM und ist daher vorwiegend für [Java](/programmiersprachen/java/)-Entwickler interessant bzw. in Bereichen, in denen [Java](/programmiersprachen/java/) und die JVM zum Einsatz kommen. Da [Java](/programmiersprachen/java/) stark typisiert und überwiegend objektorientiert ist, kann sich die Dynamik von Groovy abschreckend auf [Java](/programmiersprachen/java/)-Entwickler auswirken.

In Umfeldern, wo [Java](/programmiersprachen/java/) keine Rolle spielt, bietet Groovy keine signifikanten Vorteile gegenüber Sprachen wie [Python](/programmiersprachen/python/) und [Ruby](/programmiersprachen/ruby/) und dürfte Schwierigkeiten haben, in einem Entscheidungsprozess für eine dynamische Sprache als Sieger hervorzugehen. Hinzu kommt die geringe Popularität von Groovy, die ohne die Unterstützung weit verbreiteter Werkzeuge wie *Jenkins* und *Gradle* sicherlich noch geringer wäre. Eine Stichprobe in einem deutschen Jobportal ergab 50 mal mehr Stellenanzeigen für [Java](/programmiersprachen/java/)– als für Groovy-Entwickler.

Groovy ist seit 2003 in Entwicklung. Seitdem hat sich auch in [Java](/programmiersprachen/java/) viel getan: Typinferenz, Lambdas, Default Methods in Interfaces, Multi-Line-Strings (seit [Java](/programmiersprachen/java/) 13 als Preview) und mit [Lombok](/werkzeuge/lombok/) automatische Getter/Setter gibt es nun auch in [Java](/programmiersprachen/java/). Erweiterungen in der [Java](/programmiersprachen/java/)-Standardbibliothek, wie `List.of()` oder `java.nio.file.Files` erlauben eine kompaktere Schreibweise bestimmter Befehle, wodurch der Vorsprung von Groovy gegenüber [Java](/programmiersprachen/java/) heute nicht mehr so groß ist, wie in seiner Anfangszeit.

Wie vor allem auch in [Ruby](/programmiersprachen/ruby/) kann es in Groovy leicht passieren, schwer lesbaren Code zu produzieren, wenn man von der Vielseitigkeit der Sprache zu sehr Gebrauch macht. Ein einheitlicher Programmierstil und ein gutes Verständnis von der Sprache können dem entgegenwirken.

Groovy hatte in seiner Anfangszeit starke Performanceprobleme, was seit der Einführung von *InvokeDynamic* (siehe Link am Ende des Beitrags) Geschichte ist. Mittlerweile ist die Performance von Groovy annähernd so gut wie die von [Java](/programmiersprachen/java/).

## Datenblatt

|  |  |
| --- | --- |
| **Name** | Groovy |
| **Webseite** | [https://groovy-lang.org/](https://www.php.net/) |
| **Erscheinungsjahr** | 2003 |
| **Aktuellste Version (Stand 18. Juli 2021)** | Version 3.0.8 vom 16. April 2021 |
| **Typisierung** | dynamisch und statisch |
| **Paradigmen** | imperativ  
prozedural  
objektorientiert  
funktional  
aspektorientiert |

| Pros | Cons |
| --- | --- |
| einfacher Einstieg | außerhalb des Java-Universums kaum Vorteile gegenüber anderen dynamischen Sprachen |
| extrem flexibel | geringe Verbreitung abseits von Jenkins und Gradle |
| hervorragende Interoperabilität mit Java | inkonsistenter Programmierstil kann schnell zu schwer lesbarem Code führen |
| native Unterstützung für Arrays, Maps, Ranges und reguläre Ausdrücke | Vorteile gegenüber Java heute nicht mehr stark wie in der Anfangszeit von Groovy |
| Lambdas, optionale Typisierung, String Interpolation, Traits, implizite Getter/Setter, Monkeypatching, einfache BigDecimal-Berechnungen |  |
| gute geeignet für die Entwicklung domänenspezifischer Sprachen |  |

## virtuallet

virtuallet ist ein kleines Programm von mir, welches ich in diversen Programmiersprachen implementiert habe. [Hier](https://gitlab.com/christianpflugradt/virtuallet/-/blob/main/groovy/virtuallet.groovy) geht es direkt zum Groovy-Code von virtuallet auf GitLab. [Hier](/referenzprojekt/) gibt es weitere Infos zu virtuallet.

- [Ankündigung von Groovy als neue JVM-Sprache](https://web.archive.org/web/20030901064404/http://radio.weblogs.com/0112098/2003/08/29.html)
- [Einführung in InvokeDynamic](https://www.baeldung.com/java-invoke-dynamic)
- [Wissenschaftliche Publikation über die Geschichte von Groovy von Paul King](https://dl.acm.org/doi/pdf/10.1145/3386326)
